"use client";

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const codeSnippets = [
  "const [state, setState] = useState()",
  "useEffect(() => {}, [])",
  "async/await",
  "React.memo()",
  "npm install",
  "git commit -m",
  "docker build",
  "API.get('/users')",
  "export default",
  "import { motion }",
  "className=\"flex\"",
  "onClick={handler}",
  "return (",
  "};",
  "=>",
  "{ ...props }",
  "process.env",
  "localhost:3000"
];

export default function FloatingCode() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {Array.from({ length: 12 }).map((_, i) => {
        const snippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        const delay = Math.random() * 10;
        const duration = 15 + Math.random() * 10;
        const startX = Math.random() * 100;
        const startY = 100 + Math.random() * 20;
        
        return (
          <motion.div
            key={i}
            className="absolute text-xs font-mono text-gray-300/20 dark:text-gray-600/20 whitespace-nowrap"
            initial={{
              x: `${startX}vw`,
              y: `${startY}vh`,
              opacity: 0,
            }}
            animate={{
              x: `${startX + (Math.random() - 0.5) * 40}vw`,
              y: `${startY - 120}vh`,
              opacity: [0, 0.6, 0.6, 0],
            }}
            transition={{
              duration: duration,
              delay: delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {snippet}
          </motion.div>
        );
      })}
    </div>
  );
}
