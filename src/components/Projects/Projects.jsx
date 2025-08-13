import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode, FiWifi, FiHome, FiLayers } from 'react-icons/fi';
import TechStackScroller from '../common/TechStackScroller';

const projects = [
  {
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce solution with secure payment processing, user authentication, and admin dashboard. Built with MERN stack and Stripe integration.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Redux'],
    icon: <FiCode className="w-8 h-8" />,
    github: 'https://github.com',
    live: 'https://example.com',
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    title: 'Network Monitoring System',
    description: 'Real-time network monitoring tool for ISPs with performance analytics, alerting, and reporting features. Supports multiple network protocols and devices.',
    tags: ['Python', 'Django', 'WebSockets', 'PostgreSQL', 'Docker'],
    icon: <FiWifi className="w-8 h-8" />,
    github: 'https://github.com',
    live: 'https://example.com',
    accent: 'from-emerald-500 to-teal-600',
  },
  {
    title: 'Smart Home Automation',
    description: 'End-to-end IoT solution for home automation with mobile app control, scheduling, and energy usage monitoring. Supports various smart devices and protocols.',
    tags: ['React Native', 'Python', 'MQTT', 'Raspberry Pi', 'Node-RED'],
    icon: <FiHome className="w-8 h-8" />,
    github: 'https://github.com',
    live: 'https://example.com',
    accent: 'from-amber-500 to-orange-600',
  },
  {
    title: 'Portfolio Platform',
    description: 'Modern portfolio website with 3D visualizations, dark mode, and responsive design. Built with React, Three.js, and Framer Motion for smooth animations.',
    tags: ['React', 'Three.js', 'Tailwind CSS', 'Framer Motion', 'React Three Fiber'],
    icon: <FiLayers className="w-8 h-8" />,
    github: 'https://github.com',
    live: 'https://example.com',
    accent: 'from-purple-500 to-pink-600',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative min-h-screen py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Work
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Explore a selection of my recent projects, each crafted with attention to detail and user experience.
          </p>
        </motion.div>

          <div className="grid grid-cols-1 gap-12 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="md:flex h-full">
                  <div className="md:w-5/12 relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-90`}></div>
                    <div className="relative h-full flex items-center justify-center p-8">
                      <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                        {project.icon}
                      </div>
                    </div>
                  </div>
                  <div className="p-8 md:w-7/12">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="mb-6">
                      <TechStackScroller 
                        tags={project.tags} 
                        className="h-8"
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-white/90 dark:bg-gray-800/90 text-gray-800 dark:text-white rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        <FiGithub className="mr-2" />
                        <span>View Code</span>
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity duration-300 shadow-md hover:shadow-lg"
                      >
                        <FiExternalLink className="mr-2" />
                        <span>Live Demo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
      </div>
    </section>
  );
};

export default Projects;