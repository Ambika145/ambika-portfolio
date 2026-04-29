import { useEffect } from 'react';
import { motion } from 'framer-motion';

const easeOut = [0.16, 1, 0.3, 1];

export default function PageLoader({ onComplete }) {
  useEffect(() => {
    const t = setTimeout(onComplete, 1400);
    return () => clearTimeout(t);
  }, [onComplete]);

  const brand = 'AMBIKA · METHRE';

  return (
    <motion.div
      className="page-loader"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.7, ease: easeOut }
      }}
    >
      <div className="page-loader__inner">
        <span className="page-loader__eyebrow">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            Portfolio · Édition 2026
          </motion.span>
        </span>
        <h1 className="page-loader__brand" aria-label="Ambika Methre">
          {Array.from(brand).map((ch, i) => (
            <span className="page-loader__mask" key={i}>
              <motion.span
                className="page-loader__char"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.85,
                  delay: 0.15 + i * 0.035,
                  ease: easeOut
                }}
              >
                {ch === ' ' ? ' ' : ch}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="page-loader__bar" aria-hidden="true">
          <motion.div
            className="page-loader__bar-fill"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.1, ease: easeOut }}
          />
        </div>
        <span className="page-loader__meta">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            Loading experience…
          </motion.span>
        </span>
      </div>
    </motion.div>
  );
}
