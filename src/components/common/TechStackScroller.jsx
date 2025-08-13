import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const TechStackScroller = ({ tags, className = '' }) => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [contentWidth, setContentWidth] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  // Memoize the calculation of content width
  const updateContentWidth = useCallback(() => {
    if (contentRef.current) {
      setContentWidth(contentRef.current.scrollWidth);
    }
  }, []);

  // Update container width and check if we need to animate
  const updateContainerWidth = useCallback(() => {
    if (containerRef.current) {
      const width = containerRef.current.offsetWidth;
      setContainerWidth(width);
      
      // Check if content overflows the container
      if (contentRef.current) {
        const contentOverflows = contentRef.current.scrollWidth > width;
        setShouldAnimate(contentOverflows);
      }
    }
  }, []);

  // Initialize and handle resize events
  useEffect(() => {
    updateContainerWidth();
    updateContentWidth();
    
    const handleResize = () => {
      updateContainerWidth();
      updateContentWidth();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateContainerWidth, updateContentWidth]);

  // Animation duration based on content width
  const duration = Math.max(10, Math.min(30, contentWidth / 30)); // Clamp between 10-30s

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
    >
      <div className="relative">
        <motion.div
          ref={contentRef}
          className="flex items-center whitespace-nowrap"
          animate={shouldAnimate ? {
            x: [0, -contentWidth / 2],
            transition: {
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: duration,
                ease: 'linear'
              }
            }
          } : {}}
        >
          {[...tags, ...tags].map((tag, index) => (
            <span
              key={`${tag}-${index}`}
              className="inline-flex items-center text-xs font-medium px-3 py-1.5 mx-1 bg-white/20 dark:bg-black/20 
                         text-gray-800 dark:text-gray-200 rounded-full backdrop-blur-sm flex-shrink-0"
            >
              {tag}
            </span>
          ))}
        </motion.div>
        
        {/* Gradient fade effects */}
        <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white/80 to-transparent dark:from-gray-900/80 dark:to-transparent"></div>
        {shouldAnimate && (
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white/80 to-transparent dark:from-gray-900/80 dark:to-transparent"></div>
        )}
      </div>
    </div>
  );
};

export default TechStackScroller;
