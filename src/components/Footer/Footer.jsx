import { motion } from 'framer-motion';
import { Link as ScrollLink } from 'react-scroll';
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaReact, FaNodeJs } from 'react-icons/fa';
import { SiTailwindcss, SiVite, SiTypescript } from 'react-icons/si';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  // Handle click events to ensure they're not blocked
  const handleLinkClick = (e) => {
    e.stopPropagation();
    // Allow default link behavior
  };
  
  const navigation = {
    main: [
      { name: 'Home', to: 'home', offset: -100 },
      { name: 'Services', to: 'services', offset: -80 },
      { name: 'Projects', to: 'projects', offset: -80 },
      { name: 'About', to: 'about', offset: -80 },
      { name: 'Contact', to: 'contact', offset: -80 },
    ],
    social: [
      {
        name: 'GitHub',
        href: 'https://github.com/okioma_erick',
        icon: FiGithub,
      },
      {
        name: 'LinkedIn',
        href: 'https://linkedin.com/in/okioma-erick',
        icon: FiLinkedin,
      },
      {
        name: 'Twitter',
        href: 'https://x.com/okioma_erick',
        icon: FiTwitter,
      },
      {
        name: 'Instagram',
        href: 'https://instagram.com/okioma_erick',
        icon: FiInstagram,
      },
    ],
    contact: [
      {
        name: 'borangiuser@gmail.com',
        href: 'mailto:borangiuser@gmail.com',
        icon: FiMail,
      },
      {
        name: '+254 769 702 224',
        href: 'tel:+254769702224',
        icon: FiPhone,
      },
      {
        name: 'Nairobi, Kenya',
        href: 'https://maps.google.com/?q=Nairobi,Kenya',
        icon: FiMapPin,
        title: 'View on Google Maps',
      },
    ],
  };

  const techStack = [
    { name: 'React', icon: <FaReact className="w-5 h-5 text-blue-400" /> },
    { name: 'Node.js', icon: <FaNodeJs className="w-5 h-5 text-green-500" /> },
    { name: 'TypeScript', icon: <SiTypescript className="w-5 h-5 text-blue-500" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="w-5 h-5 text-cyan-400" /> },
    { name: 'Vite', icon: <SiVite className="w-5 h-5 text-purple-500" /> },
  ];

  return (
    <footer className="bg-gray-900 border-t border-gray-800 relative z-50" style={{ WebkitUserSelect: 'text', userSelect: 'text' }}>
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold">Erick Okioma</h3>
            <p className="text-gray-400">
              Web Developer & ISP Specialist crafting digital experiences that make an impact.
            </p>
            <div className="flex space-x-4">
              {navigation.social.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                  whileHover={{ y: -2 }}
                  aria-label={item.name}
                  title={item.name}
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navigation.main.map((item) => (
                <motion.li
                  key={item.name}
                  whileHover={{ x: 5 }}
                  className="transition-transform duration-200 cursor-pointer"
                >
                  <ScrollLink
                    to={item.to}
                    spy={true}
                    smooth={true}
                    offset={item.offset}
                    duration={500}
                    className="text-gray-400 hover:text-white transition-colors duration-200 block py-1"
                    activeClass="text-white font-medium"
                  >
                    {item.name}
                  </ScrollLink>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              {navigation.contact.map((item) => (
                <motion.li 
                  key={item.name} 
                  className="flex items-start"
                  whileHover={{ x: 3 }}
                >
                  <item.icon className="h-5 w-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 relative z-10"
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    title={item.title || item.name}
                    onClick={handleLinkClick}
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Built With</h3>
            <div className="grid grid-cols-2 gap-4">
              {techStack.map((tech) => (
                <motion.div
                  key={tech.name}
                  className="flex items-center space-x-2 bg-gray-800/50 rounded-lg p-3"
                  whileHover={{ y: -2 }}
                >
                  {tech.icon}
                  <span className="text-gray-300 text-sm">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section with Borangi Information */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col space-y-3">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                &copy; {currentYear} Erick Okioma. All rights reserved.
              </p>
              <p className="text-gray-500 text-sm">
                A product of <a href="https://borangi.onrender.com/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline hover:text-blue-300 transition-colors">Borangi</a> Technologies
              </p>
            </div>
            <p className="text-gray-500 text-sm text-center md:text-left">
              Erick Okioma works at <a href="https://borangi.onrender.com/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline hover:text-blue-300 transition-colors">Borangi</a>, an ICT company delivering better online resources and next-generation internet solutions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
