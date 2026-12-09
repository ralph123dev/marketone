'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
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

function mergeComments(savedComments) {
  if (!savedComments || typeof savedComments !== 'object') {
    return initialComments;
  }
  const merged = { ...initialComments };
  for (const [prodId, list] of Object.entries(savedComments)) {
    if (Array.isArray(list)) {
      const existingIds = new Set((merged[prodId] || []).map((c) => c.id));
      const extra = list.filter((c) => !existingIds.has(c.id));
      merged[prodId] = [...extra, ...(merged[prodId] || [])];
    }
  }
  return merged;
}

const SERVER_SNAPSHOT = {
  cart: [],
  user: null,
  accounts: [],
  commentsByProduct: initialComments,
  orders: [],
  hydrated: false,
};

let clientSnapshot = null;
const listeners = new Set();

function readClientSnapshot() {
  if (typeof window === 'undefined') return SERVER_SNAPSHOT;
  if (clientSnapshot) return clientSnapshot;

  const savedCart = safeParse(localStorage.getItem(STORAGE_KEYS.cart), []);
  const savedUser = safeParse(localStorage.getItem(STORAGE_KEYS.user), null);
  const savedAccounts = safeParse(localStorage.getItem(STORAGE_KEYS.accounts), []);
  const savedComments = safeParse(localStorage.getItem(STORAGE_KEYS.comments), null);
  const savedOrders = safeParse(localStorage.getItem(STORAGE_KEYS.orders), []);

  clientSnapshot = {
    cart: Array.isArray(savedCart) ? savedCart : [],
    user: savedUser && typeof savedUser === 'object' ? savedUser : null,
    accounts: Array.isArray(savedAccounts) ? savedAccounts : [],
    commentsByProduct: mergeComments(savedComments),
    orders: Array.isArray(savedOrders) ? savedOrders : [],
    hydrated: true,
  };
  return clientSnapshot;
}

function updateStore(updater) {
  const current = readClientSnapshot();
  const next = updater(current);
  clientSnapshot = { ...next, hydrated: true };

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(clientSnapshot.cart));
    if (clientSnapshot.user) {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(clientSnapshot.user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.user);
    }
    localStorage.setItem(
      STORAGE_KEYS.accounts,
      JSON.stringify(clientSnapshot.accounts),
    );
    localStorage.setItem(
      STORAGE_KEYS.comments,
      JSON.stringify(clientSnapshot.commentsByProduct),
    );
    localStorage.setItem(
      STORAGE_KEYS.orders,
      JSON.stringify(clientSnapshot.orders),
    );
  }

  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  const onStorage = () => {
    clientSnapshot = null;
    listener();
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage);
    }
  };
}

export default function CartProvider({ children }) {
  const store = useSyncExternalStore(
    subscribe,
    readClientSnapshot,
    () => SERVER_SNAPSHOT,
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [authModal, setAuthModal] = useState({
    open: false,
    redirectPath: '/',
    reason: '',
  });
  const [commentModalProduct, setCommentModalProduct] = useState(null);

  const add = useCallback((product, selectedSize, qty = 1) => {
    if (!product || !product.id) return;
    const size = selectedSize || product.sizes?.[0] || 'Standard';
    updateStore((prev) => {
      const idx = prev.cart.findIndex(
        (item) => item.productId === product.id && item.size === size,
      );
      const nextCart =
        idx >= 0
          ? prev.cart.map((item, i) =>
              i === idx ? { ...item, quantity: item.quantity + qty } : item,
            )
          : [...prev.cart, { productId: product.id, size, quantity: qty }];
      return { ...prev, cart: nextCart };
    });
  }, []);

  const updateQuantity = useCallback((productId, size, delta) => {
    updateStore((prev) => ({
      ...prev,
      cart: prev.cart
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    }));
  }, []);

  const removeFromCart = useCallback((productId, size) => {
    updateStore((prev) => ({
      ...prev,
      cart: prev.cart.filter(
        (item) => !(item.productId === productId && item.size === size),
      ),
    }));
  }, []);

  const clearCart = useCallback(() => {
    updateStore((prev) => ({ ...prev, cart: [] }));
  }, []);

  const registerProfile = useCallback(({ nom, prenom, email }) => {
    const cleanNom = nom.trim();
    const cleanPrenom = prenom.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanNom || !cleanPrenom || !cleanEmail) {
      return {
        ok: false,
        error: 'Veuillez renseigner votre nom, prénom et adresse email.',
      };
    }

    const profile = {
      nom: cleanNom,
      prenom: cleanPrenom,
      email: cleanEmail,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    updateStore((prev) => ({
      ...prev,
      accounts: [
        profile,
        ...prev.accounts.filter((acc) => acc.email.toLowerCase() !== cleanEmail),
      ],
      user: profile,
    }));

    return { ok: true, user: profile };
  }, []);

  const loginWithEmail = useCallback((email) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      return { ok: false, error: 'Veuillez saisir votre adresse email.' };
    }
    const current = readClientSnapshot();
    const found = current.accounts.find(
      (acc) => acc.email.toLowerCase() === cleanEmail,
    );
    if (!found) {
      return {
        ok: false,
        error:
          'Aucun compte trouvé avec cet email sur cet appareil. Veuillez d’abord créer un compte.',
      };
    }
    updateStore((prev) => ({ ...prev, user: found }));
    return { ok: true, user: found };
  }, []);

  const logout = useCallback(() => {
    updateStore((prev) => ({ ...prev, user: null }));
  }, []);

  const getComments = useCallback(
    (productId) => store.commentsByProduct[String(productId)] || [],
    [store.commentsByProduct],
  );

  const addComment = useCallback((productId, text) => {
    const current = readClientSnapshot();
    if (!current.user) {
      return { ok: false, requiresAuth: true };
    }
    const cleanText = text.trim();
    if (!cleanText) {
      return {
        ok: false,
        error: 'Veuillez écrire un commentaire avant de publier.',
      };
    }
    const entry = {
      id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      author: `${current.user.prenom} ${current.user.nom}`,
      email: current.user.email,
      text: cleanText,
      date: new Date().toISOString().slice(0, 10),
    };
    updateStore((prev) => {
      const key = String(productId);
      return {
        ...prev,
        commentsByProduct: {
          ...prev.commentsByProduct,
          [key]: [entry, ...(prev.commentsByProduct[key] || [])],
        },
      };
    });
    return { ok: true, comment: entry };
  }, []);

  const recordOrder = useCallback((orderPayload) => {
    const entry = {
      id: `CMD-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString().slice(0, 10),
      ...orderPayload,
    };
    updateStore((prev) => ({
      ...prev,
      orders: [entry, ...prev.orders],
    }));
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
      if (!store.user) {
        openAuthPrompt(
          redirectPath || `/produits/${product.id}#commentaires`,
          'Pour commenter cet article, veuillez d’abord créer votre compte ou vous connecter à votre compte.',
        );
        return;
      }
      setCommentModalProduct(product);
    },
    [store.user, openAuthPrompt],
  );

  const closeQuickComment = useCallback(() => {
    setCommentModalProduct(null);
  }, []);

  const cartItems = useMemo(() => {
    return store.cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return { ...item, product };
      })
      .filter(Boolean);
  }, [store.cart]);

  const count = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      ),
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
      user: store.user,
      accounts: store.accounts,
      hydrated: store.hydrated,
      registerProfile,
      loginWithEmail,
      logout,
      getComments,
      addComment,
      orders: store.orders,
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
      store.user,
      store.accounts,
      store.hydrated,
      store.orders,
      registerProfile,
      loginWithEmail,
      logout,
      getComments,
      addComment,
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
