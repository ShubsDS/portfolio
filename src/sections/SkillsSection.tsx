import { motion } from 'framer-motion';
import { skillCategories, practices, tools } from '../data/mockData';

const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold text-center mb-12 text-primary"
        >
          My Skills
        </motion.h2>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
            >
              <h3 className="font-bold text-xl mb-4 text-primary text-center">
                {category.name}
              </h3>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: (index * 0.2) + (skillIndex * 0.1) }}
                    viewport={{ once: true }}
                    className="flex items-center text-gray-700"
                  >
                    <span className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></span>
                    <span className="hover:text-accent transition-colors">{skill}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Practices and Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gray-100 rounded-xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Practices */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-primary">
                Practices
              </h3>
              <ul className="space-y-2">
                {practices.map((practice, index) => (
                  <motion.li
                    key={practice}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 + (index * 0.1) }}
                    viewport={{ once: true }}
                    className="flex items-center text-gray-700"
                  >
                    <span className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></span>
                    <span className="hover:text-accent transition-colors">{practice}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-primary">
                Tools
              </h3>
              <ul className="space-y-2">
                {tools.map((tool, index) => (
                  <motion.li
                    key={tool}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 + (index * 0.1) }}
                    viewport={{ once: true }}
                    className="flex items-center text-gray-700"
                  >
                    <span className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></span>
                    <span className="hover:text-accent transition-colors">{tool}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            I'm passionate about learning new technologies and continuously improving my skills. 
            My experience spans across the full stack, with a focus on building scalable and maintainable solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection; 