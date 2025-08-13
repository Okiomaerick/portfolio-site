import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

// Inline styles for better performance
const backgroundStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  willChange: 'transform',
  zIndex: 0,
  filter: 'brightness(0.8)',
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  backgroundBlendMode: 'overlay',
  transition: 'opacity 0.5s ease-in-out',
};

const overlayStyle = {
  position: 'relative',
  zIndex: 1,
  minHeight: '100vh',
  width: '100%',
};

const Background = ({ image, children }) => {
  const { isDarkMode } = useTheme();
  const bgRef = useRef(null);
  const overlayRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Handle background image loading
  useEffect(() => {
    if (!image) {
      console.error('No image URL provided to Background component');
      setImageError(true);
      return;
    }

    // Create a new image to test loading
    const img = new Image();
    
    // Log the full image URL for debugging
    let fullImageUrl;
    try {
      // Handle both absolute and relative URLs
      if (image.startsWith('http') || image.startsWith('//')) {
        fullImageUrl = image;
      } else if (image.startsWith('/')) {
        fullImageUrl = `${window.location.origin}${image}`;
      } else {
        fullImageUrl = `${window.location.origin}/${image}`;
      }
      
      console.log('Attempting to load background image from:', fullImageUrl);
      
      // Add a timestamp to prevent caching issues
      const timestamp = new Date().getTime();
      const cacheBusterUrl = `${fullImageUrl}${fullImageUrl.includes('?') ? '&' : '?'}_t=${timestamp}`;
      
      console.log('Cache-busted URL:', cacheBusterUrl);
      
      // Set up event handlers before setting src
      img.onload = () => {
        console.log('Background image loaded successfully');
        setImageLoaded(true);
        setImageError(false);
        
        // Set background image on the element
        if (bgRef.current) {
          bgRef.current.style.backgroundImage = `url(${fullImageUrl})`;
          bgRef.current.style.opacity = '1';
        }
      };
      
      img.onerror = (e) => {
        console.error('Failed to load background image:', {
          originalUrl: image,
          resolvedUrl: fullImageUrl,
          error: e,
          timestamp: new Date().toISOString()
        });
        setImageError(true);
        setImageLoaded(false);
      };
      
      // Set the source after setting up handlers
      img.src = cacheBusterUrl;
      
      // Set a timeout to handle cases where the image doesn't load
      const timeoutId = setTimeout(() => {
        if (!imageLoaded && !imageError) {
          console.warn('Image loading timed out:', fullImageUrl);
          setImageError(true);
          setImageLoaded(false);
        }
      }, 5000); // 5 second timeout
      
      return () => {
        clearTimeout(timeoutId);
        img.onload = null;
        img.onerror = null;
      };
      
    } catch (e) {
      console.error('Error in background image loading:', e);
      setImageError(true);
      setImageLoaded(false);
    }
  }, [image]);

  // Apply parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return;
      const scrollPosition = window.scrollY;
      bgRef.current.style.transform = `translateY(${scrollPosition * 0.1}px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update overlay when theme changes
  useEffect(() => {
    if (!overlayRef.current) return;
    overlayRef.current.style.background = isDarkMode 
      ? `linear-gradient(to bottom, rgba(17, 24, 39, 0.8) 0%, rgba(17, 24, 39, 0.6) 100%)`
      : `linear-gradient(to bottom, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.4) 100%)`;
  }, [isDarkMode]);

  // Show a loading/error state if the image fails to load
  if (imageError) {
    return (
      <div style={{ 
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a202c 0%, #2d3748 100%)',
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          padding: '2rem',
          textAlign: 'center',
        }}>
          <div style={{ 
            color: '#f87171', 
            fontSize: '1.25rem',
            marginBottom: '1rem',
            fontWeight: '500',
          }}>
            ⚠️ Background Image Not Available
          </div>
          <div style={{ 
            color: '#9ca3af',
            fontSize: '0.875rem',
            fontFamily: 'monospace',
            wordBreak: 'break-all',
            maxWidth: '100%',
            opacity: 0.8,
          }}>
            {image || 'No image URL provided'}
          </div>
          <div style={{ marginTop: '2rem' }}>
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden' }}>
      {/* Fallback background color */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, #1a202c 0%, #2d3748 100%)',
        zIndex: 0,
      }} />
      
      {/* Background Image with Parallax */}
      <div
        ref={bgRef}
        style={{
          ...backgroundStyle,
          opacity: imageLoaded ? 1 : 0,
          backgroundImage: `url(${image})`,
        }}
      />
      
      {/* Content Overlay */}
      <div
        ref={overlayRef}
        style={{
          ...overlayStyle,
          background: isDarkMode 
            ? 'linear-gradient(to bottom, rgba(17, 24, 39, 0.8) 0%, rgba(17, 24, 39, 0.6) 70%)' 
            : 'linear-gradient(to bottom, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0.5) 70%)',
          transition: 'background 0.3s ease-in-out',
        }}
      >
        {children}
      </div>
      
      {/* Global styles for fixed backgrounds */}
      <style jsx global>{`
        /* Ensure proper rendering on iOS and mobile devices */
        @supports (-webkit-touch-callout: none) {
          html, body {
            height: 100%;
            overflow-x: hidden;
          }
          
          /* Fix for iOS viewport units */
          @supports (-webkit-touch-callout: none) {
            .h-screen {
              height: -webkit-fill-available;
            }
          }
        }
        
        /* Smooth scrolling for the entire app */
        html {
          scroll-behavior: smooth;
        }
        
        /* Better mobile experience */
        @media (max-width: 768px) {
          /* Ensure fixed backgrounds work on mobile */
          [style*="position: fixed"] {
            background-attachment: scroll !important;
          }
          
          /* Improve touch targets */
          a, button, [role="button"] {
            min-height: 44px;
            min-width: 44px;
          }
        }
      `}</style>
    </div>
  );
};

export default Background;
