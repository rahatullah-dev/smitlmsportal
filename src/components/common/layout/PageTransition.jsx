import React from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '../../../animations/pageTransitions';

export default function PageTransition({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full flex-1"
    >
      {children}
    </motion.div>
  );
}
