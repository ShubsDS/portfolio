import { motion } from 'framer-motion';
import { education } from '../data/mockData';

const EducationSection = () => {
  return (
    <section id="education" className="py-16 px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold text-center mb-12 text-primary"
        >
          My Education
        </motion.h2>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.article
              key={`${edu.institution}-${edu.degree}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-accent/30 hover:shadow-md transition-all duration-300"
            >
              <div className="flex gap-6 items-start">
                {/* Institution Logo */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex-shrink-0"
                >
                  <img
                    src={edu.logoUrl}
                    alt={`${edu.institution} logo`}
                    className="w-16 h-16 object-contain rounded-lg bg-white p-2 border border-gray-300 group-hover:border-accent/30 transition-colors"
                  />
                </motion.div>

                {/* Education Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-xl text-primary group-hover:text-accent transition-colors mb-2">
                    {edu.degree}
                  </h3>
                  
                  <p className="font-semibold text-gray-800 mb-4">
                    {edu.institution}
                  </p>
                  
                  {/* Education Details */}
                  <ul className="space-y-2">
                    {edu.details.map((detail, detailIndex) => (
                      <motion.li
                        key={detail}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.4 + (detailIndex * 0.1) }}
                        viewport={{ once: true }}
                        className="flex items-start text-gray-600"
                      >
                        <span className="w-2 h-2 bg-accent rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        <span className="leading-relaxed hover:text-accent transition-colors">
                          {detail}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Education Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12 p-6 bg-gray-50 rounded-xl border border-gray-200"
        >
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            My educational background has provided me with a strong foundation in computer science principles, 
            which I continue to build upon through continuous learning and practical experience.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection; 