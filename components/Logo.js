import Image from 'next/image';
import logo from '@/asstes/logo.jpg';

// Le logo occupe la zone centrale de l’image : on la recadre pour retirer les marges blanches.
const BOX = { x: 308, y: 131, w: 465, h: 340 };

export default function Logo({ height = 64 }) {
  const s = height / BOX.h;
  return (
    <span style={{ display: 'inline-block', position: 'relative', overflow: 'hidden', width: BOX.w * s, height: BOX.h * s }}>
      <Image
        src={logo}
        alt="Market One"
        width={Math.round(logo.width * s)}
        height={Math.round(logo.height * s)}
        priority
        style={{ position: 'absolute', left: -BOX.x * s, top: -BOX.y * s, maxWidth: 'none' }}
      />
    </span>
  );
}
