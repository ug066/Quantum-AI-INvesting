import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const LOGO_SRC = '/images/Quantum-Ai-Investing-logo-1.webp';

export default function Logo({ height = 38, onLight = false }) {
  const [invert, setInvert] = useState(false);

  useEffect(() => {
    if (!onLight) return;
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let sum = 0;
        let count = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] > 100) {
            sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
            count += 1;
          }
        }
        if (count > 0) setInvert(sum / count > 150);
      } catch {
        setInvert(false);
      }
    };
    img.src = LOGO_SRC;
  }, [onLight]);

  return (
    <Link to="/" className="logo" aria-label="Quantum AI Investing home">
      <img
        src={LOGO_SRC}
        alt="Quantum AI Investing"
        height={height}
        style={{ height, width: 'auto', filter: invert ? 'invert(1) hue-rotate(180deg)' : 'none' }}
      />
    </Link>
  );
}
