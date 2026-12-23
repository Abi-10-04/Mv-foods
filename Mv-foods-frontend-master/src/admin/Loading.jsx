import React from 'react';
import { motion } from 'framer-motion';

const LoadingComponent = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex flex-col items-center gap-6">
        {/* MV FOODS Brand */}
        <motion.div
          className="text-center mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-1">MV FOODS</h1>
          <motion.p
            className="text-sm text-orange-600 font-medium tracking-wide"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Crafted with Love, Served with Pride
          </motion.p>
        </motion.div>

        {/* Animated Chef Image */}
        <div className="relative w-32 h-32">
          <motion.div
            className="w-full h-full"
            animate={{
              rotate: [0, -5, 5, -5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Chef Hat */}
              <ellipse cx="100" cy="80" rx="50" ry="15" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2"/>
              <rect x="60" y="80" width="80" height="50" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" rx="5"/>
              <ellipse cx="100" cy="50" rx="45" ry="30" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2"/>
              
              {/* Hat Details */}
              <path d="M70 65 Q100 55 130 65" stroke="#F3F4F6" strokeWidth="2" fill="none"/>
              <path d="M75 75 Q100 68 125 75" stroke="#F3F4F6" strokeWidth="2" fill="none"/>
              
              {/* Face */}
              <circle cx="100" cy="140" r="35" fill="#FBBF24"/>
              
              {/* Eyes */}
              <circle cx="90" cy="135" r="3" fill="#374151"/>
              <circle cx="110" cy="135" r="3" fill="#374151"/>
              
              {/* Smile */}
              <path d="M85 145 Q100 152 115 145" stroke="#374151" strokeWidth="2" fill="none" strokeLinecap="round"/>
              
              {/* Mustache */}
              <path d="M85 142 Q95 145 100 143" stroke="#374151" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <path d="M115 142 Q105 145 100 143" stroke="#374151" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            </svg>
          </motion.div>
          
          {/* Floating Snack Items */}
          <motion.div
            className="absolute"
            style={{ top: '10%', right: '-20%' }}
            animate={{
              y: [0, -10, 0],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <ellipse cx="20" cy="20" rx="15" ry="8" fill="#FCD34D" stroke="#F59E0B" strokeWidth="2"/>
              <ellipse cx="20" cy="20" rx="12" ry="6" fill="#FEF3C7"/>
              <path d="M12 20 Q20 15 28 20" stroke="#F59E0B" strokeWidth="1"/>
            </svg>
          </motion.div>

          <motion.div
            className="absolute"
            style={{ top: '50%', left: '-25%' }}
            animate={{
              y: [0, -8, 0],
              rotate: [0, -8, 0]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          >
            <svg width="35" height="35" viewBox="0 0 35 35" fill="none">
              <circle cx="17.5" cy="17.5" r="13" fill="#DC2626" stroke="#991B1B" strokeWidth="2"/>
              <circle cx="17.5" cy="17.5" r="10" fill="#EF4444"/>
              <circle cx="12" cy="14" r="2" fill="#FCA5A5"/>
              <circle cx="20" cy="12" r="1.5" fill="#FCA5A5"/>
              <circle cx="17" cy="20" r="2" fill="#FCA5A5"/>
            </svg>
          </motion.div>

          <motion.div
            className="absolute"
            style={{ bottom: '10%', right: '-15%' }}
            animate={{
              y: [0, -12, 0],
              rotate: [0, 10, 0]
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          >
            <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
              <rect x="5" y="12" width="28" height="18" rx="3" fill="#D97706" stroke="#92400E" strokeWidth="2"/>
              <rect x="8" y="15" width="22" height="12" rx="2" fill="#F59E0B"/>
              <line x1="15" y1="18" x2="15" y2="24" stroke="#FCD34D" strokeWidth="1.5"/>
              <line x1="19" y1="18" x2="19" y2="24" stroke="#FCD34D" strokeWidth="1.5"/>
              <line x1="23" y1="18" x2="23" y2="24" stroke="#FCD34D" strokeWidth="1.5"/>
            </svg>
          </motion.div>
        </div>

        {/* Animated Text */}
        <motion.div
          className="flex gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {['L', 'o', 'a', 'd', 'i', 'n', 'g', ' ', 's', 'n', 'a', 'c', 'k', 's', '.', '.', '.'].map((letter, index) => (
            <motion.span
              key={index}
              className="text-xl font-medium text-gray-700"
              animate={{
                opacity: [0.4, 1, 0.4]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.06,
                ease: "easeInOut"
              }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </motion.div>

        {/* Snack Packet Indicators */}
        <div className="flex gap-4 items-end">
          <motion.svg
            width="30"
            height="40"
            viewBox="0 0 30 40"
            animate={{
              y: [0, -12, 0],
              rotate: [0, -5, 0]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <rect x="5" y="5" width="20" height="30" rx="2" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5"/>
            <rect x="8" y="8" width="14" height="6" rx="1" fill="#FCA5A5"/>
            <text x="15" y="23" fontSize="8" fill="#FFF" textAnchor="middle" fontWeight="bold">LAYS</text>
          </motion.svg>

          <motion.svg
            width="30"
            height="40"
            viewBox="0 0 30 40"
            animate={{
              y: [0, -12, 0],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: 0.2,
              ease: "easeInOut"
            }}
          >
            <rect x="5" y="5" width="20" height="30" rx="2" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5"/>
            <rect x="8" y="8" width="14" height="6" rx="1" fill="#FCD34D"/>
            <circle cx="15" cy="22" r="6" fill="#D97706"/>
            <circle cx="15" cy="22" r="4" fill="#FBBF24"/>
          </motion.svg>

          <motion.svg
            width="30"
            height="40"
            viewBox="0 0 30 40"
            animate={{
              y: [0, -12, 0],
              rotate: [0, -5, 0]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: 0.4,
              ease: "easeInOut"
            }}
          >
            <rect x="5" y="5" width="20" height="30" rx="2" fill="#10B981" stroke="#047857" strokeWidth="1.5"/>
            <rect x="8" y="8" width="14" height="6" rx="1" fill="#6EE7B7"/>
            <path d="M12 20 L15 25 L18 20 L15 22 Z" fill="#FFF"/>
          </motion.svg>
        </div>

        {/* Progress Bar */}
        <div className="w-56 h-2 bg-gray-200 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-gradient-to-r from-yellow-500 via-orange-400 to-red-500 rounded-full"
            animate={{
              x: ['-100%', '100%']
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        {/* Crunch Lines Effect */}
        <div className="flex gap-2">
          {[0, 1, 2, 3].map((index) => (
            <motion.div
              key={index}
              className="w-0.5 bg-orange-400 rounded-full"
              animate={{
                height: [8, 16, 8],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: index * 0.15,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingComponent;