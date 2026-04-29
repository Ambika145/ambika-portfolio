import { motion } from 'framer-motion';

const variants = {
  hidden: (y) => ({ opacity: 0, y }),
  shown: { opacity: 1, y: 0 }
};

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
  as = 'div',
  duration = 0.7
}) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      custom={y}
      variants={variants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
