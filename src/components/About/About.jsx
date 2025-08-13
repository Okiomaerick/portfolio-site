import { motion } from 'framer-motion';
import { FiCode, FiServer, FiCpu, FiCloud, FiLayers } from 'react-icons/fi';

const skills = [
  { 
    name: 'Web Development', 
    level: 90,
    icon: <FiCode className="w-5 h-5 text-blue-500" />,
    description: 'Full-stack development with modern JavaScript frameworks and libraries.'
  },
  { 
    name: 'Network Engineering', 
    level: 88,
    icon: <FiServer className="w-5 h-5 text-emerald-500" />,
    description: 'Designing and implementing robust network infrastructures.'
  },
  { 
    name: 'IoT Solutions', 
    level: 85,
    icon: <FiCpu className="w-5 h-5 text-amber-500" />,
    description: 'Building connected devices and smart systems.'
  },
  { 
    name: 'Cloud Architecture', 
    level: 87,
    icon: <FiCloud className="w-5 h-5 text-indigo-500" />,
    description: 'Scalable and secure cloud infrastructure design.'
  },
  { 
    name: 'DevOps', 
    level: 82,
    icon: <FiServer className="w-5 h-5 text-purple-500" />,
    description: 'CI/CD pipelines and infrastructure as code.'
  },
  { 
    name: 'UI/UX Design', 
    level: 78,
    icon: <FiLayers className="w-5 h-5 text-pink-500" />,
    description: 'Creating intuitive and engaging user experiences.'
  },
];

const About = () => {
  return (
    <section id="about" className="relative min-h-screen py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get to know the person behind the code and my journey in technology.
          </p>
        </motion.div>

        <div className="flex flex-col items-center max-w-6xl mx-auto">
          <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-3/5"
            >
              <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  I'm <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Erick Okioma</span>
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  A passionate Web Developer and ISP Specialist with over 5 years of experience in building scalable web applications 
                  and robust network infrastructures. I specialize in creating seamless digital experiences that bridge the gap 
                  between technology and user needs.
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                  My journey in tech has taken me from configuring network hardware to developing full-stack applications, 
                  giving me a unique perspective on both infrastructure and software development. I'm dedicated to continuous 
                  learning and staying at the forefront of emerging technologies.
                </p>

                <div>
                  <h4 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 pb-2 border-b border-gray-200 dark:border-gray-700">
                    Core Competencies
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skills.map((skill, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="bg-white/50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="p-2 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                            {skill.icon}
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-900 dark:text-white">{skill.name}</h5>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{skill.description}</p>
                          </div>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 mt-3">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                            className={`h-full rounded-full ${
                              skill.level > 85 ? 'bg-gradient-to-r from-blue-500 to-indigo-600' :
                              skill.level > 80 ? 'bg-gradient-to-r from-emerald-500 to-teal-600' :
                              'bg-gradient-to-r from-amber-500 to-orange-600'
                            }`}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
      </div>
    </section>
  );
};

export default About;