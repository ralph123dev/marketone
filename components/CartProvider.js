'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { getProductById, initialComments } from '@/data/products';
import StoreModals from './StoreModals';

const STORAGE_KEYS = {
  cart: 'marketone_cart_v1',
  user: 'marketone_user_v1',
  accounts: 'marketone_accounts_v1',
  comments: 'marketone_comments_v1',
  orders: 'marketone_orders_v1',
};

const CartContext = createContext(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart doit être utilisé à l’intérieur de CartProvider');
  }
  return ctx;
}

export const useStore = useCart;

function safeParse(raw, fallback) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [commentsByProduct, setCommentsByProduct] = useState(initialComments);
  const [orders, setOrders] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [authModal, setAuthModal] = useState({
    open: false,
    redirectPath: '/',
    reason: '',
  });
  const [commentModalProduct, setCommentModalProduct] = useState(null);

  useEffect(() => {
    const savedCart = safeParse(localStorage.getItem(STORAGE_KEYS.cart), []);
    const savedUser = safeParse(localStorage.getItem(STORAGE_KEYS.user), null);
    const savedAccounts = safeParse(localStorage.getItem(STORAGE_KEYS.accounts), []);
    const savedComments = safeParse(localStorage.getItem(STORAGE_KEYS.comments), null);
    const savedOrders = safeParse(localStorage.getItem(STORAGE_KEYS.orders), []);

    if (Array.isArray(savedCart)) setCart(savedCart);
    if (savedUser && typeof savedUser === 'object') setUser(savedUser);
    if (Array.isArray(savedAccounts)) setAccounts(savedAccounts);
    if (savedComments && typeof savedComments === 'object') {
      const merged = { ...initialComments };
      for (const [prodId, list] of Object.entries(savedComments)) {
        if (Array.isArray(list)) {
          const existingIds = new Set((merged[prodId] || []).map((c) => c.id));
          const extra = list.filter((c) => !existingIds.has(c.id));
          merged[prodId] = [...extra, ...(merged[prodId] || [])];
        }
      }
      setCommentsByProduct(merged);
    }
    if (Array.isArray(savedOrders)) setOrders(savedOrders);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (user) {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.user);
    }
  }, [user, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
  }, [accounts, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(commentsByProduct));
  }, [commentsByProduct, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders, hydrated]);

  const add = useCallback((product, selectedSize, qty = 1) => {
    if (!product || !product.id) return;
    const size = selectedSize || product.sizes?.[0] || 'Standard';
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.size === size,
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + qty } : item,
        );
      }
      return [...prev, { productId: product.id, size, quantity: qty }];
    });
  }, []);

  const updateQuantity = useCallback((productId, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId, size) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size)),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const registerProfile = useCallback(({ nom, prenom, email }) => {
    const cleanNom = nom.trim();
    const cleanPrenom = prenom.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanNom || !cleanPrenom || !cleanEmail) {
      return { ok: false, error: 'Veuillez renseigner votre nom, prénom et adresse email.' };
    }

    const profile = {
      nom: cleanNom,
      prenom: cleanPrenom,
      email: cleanEmail,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setAccounts((prev) => {
      const filtered = prev.filter((acc) => acc.email.toLowerCase() !== cleanEmail);
      return [profile, ...filtered];
    });
    setUser(profile);
    return { ok: true, user: profile };
  }, []);

  const loginWithEmail = useCallback(
    (email) => {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail) {
        return { ok: false, error: 'Veuillez saisir votre adresse email.' };
      }
      const found = accounts.find((acc) => acc.email.toLowerCase() === cleanEmail);
      if (!found) {
        return {
          ok: false,
          error:
            'Aucun compte trouvé avec cet email sur cet appareil. Veuillez d’abord créer un compte.',
        };
      }
      setUser(found);
      return { ok: true, user: found };
    },
    [accounts],
  );

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const getComments = useCallback(
    (productId) => commentsByProduct[String(productId)] || [],
    [commentsByProduct],
  );

  const addComment = useCallback(
    (productId, text) => {
      if (!user) {
        return { ok: false, requiresAuth: true };
      }
      const cleanText = text.trim();
      if (!cleanText) {
        return { ok: false, error: 'Veuillez écrire un commentaire avant de publier.' };
      }
      const entry = {
        id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        author: `${user.prenom} ${user.nom}`,
        email: user.email,
        text: cleanText,
        date: new Date().toISOString().slice(0, 10),
      };
      setCommentsByProduct((prev) => {
        const key = String(productId);
        return {
          ...prev,
          [key]: [entry, ...(prev[key] || [])],
        };
      });
      return { ok: true, comment: entry };
    },
    [user],
  );

  const recordOrder = useCallback((orderPayload) => {
    const entry = {
      id: `CMD-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString().slice(0, 10),
      ...orderPayload,
    };
    setOrders((prev) => [entry, ...prev]);
    return entry;
  }, []);

  const openAuthPrompt = useCallback((redirectPath = '/', reason = '') => {
    setAuthModal({
      open: true,
      redirectPath,
      reason:
        reason ||
        'Pour publier un commentaire, veuillez d’abord créer votre compte ou vous connecter.',
    });
  }, []);

  const closeAuthPrompt = useCallback(() => {
    setAuthModal((prev) => ({ ...prev, open: false }));
  }, []);

  const openQuickComment = useCallback(
    (product, redirectPath = '/') => {
      if (!user) {
        openAuthPrompt(
          redirectPath || `/produits/${product.id}#commentaires`,
          'Pour commenter cet article, veuillez d’abord créer votre compte ou vous connecter à votre compte.',
        );
        return;
      }
      setCommentModalProduct(product);
    },
    [user, openAuthPrompt],
  );

  const closeQuickComment = useCallback(() => {
    setCommentModalProduct(null);
  }, []);

  const cartItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return { ...item, product };
      })
      .filter(Boolean);
  }, [cart]);

  const count = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cartItems],
  );

  const value = useMemo(
    () => ({
      cartItems,
      count,
      subtotal,
      add,
      updateQuantity,
      removeFromCart,
      clearCart,
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      user,
      accounts,
      hydrated,
      registerProfile,
      loginWithEmail,
      logout,
      getComments,
      addComment,
      orders,
      recordOrder,
      authModal,
      openAuthPrompt,
      closeAuthPrompt,
      commentModalProduct,
      openQuickComment,
      closeQuickComment,
    }),
    [
      cartItems,
      count,
      subtotal,
      add,
      updateQuantity,
      removeFromCart,
      clearCart,
      cartOpen,
      user,
      accounts,
      hydrated,
      registerProfile,
      loginWithEmail,
      logout,
      getComments,
      addComment,
      orders,
      recordOrder,
      authModal,
      openAuthPrompt,
      closeAuthPrompt,
      commentModalProduct,
      openQuickComment,
      closeQuickComment,
    ],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <StoreModals />
    </CartContext.Provider>
  );
}
