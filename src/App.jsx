import { useEffect } from 'react';
import { useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import Projects from './components/Projects/Projects';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  const { isDarkMode } = useTheme();

  // Set initial theme class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <Navbar />
      <main className="w-full">
        <Hero />
        <Services />
        <Projects />
        <About />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
