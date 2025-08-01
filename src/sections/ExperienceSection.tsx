import { motion } from 'framer-motion';
import { experience } from '../data/mockData';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16 px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold text-center mb-12 text-primary"
        >
          My Experience
        </motion.h2>

        <div className="space-y-8">
          {experience.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Timeline Line - only show for non-last items */}
              {index < experience.length - 1 && (
                <div className="absolute left-8 top-20 w-px h-16 bg-gradient-to-b from-accent to-gray-300"></div>
              )}

              <div className="flex gap-6 items-start bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:border-accent/20">
                {/* Company Logo */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex-shrink-0"
                >
                  <img
                    src={item.logoUrl}
                    alt={`${item.company} logo`}
                    className="w-16 h-16 object-contain rounded-lg bg-gray-50 p-2 border border-gray-200 group-hover:border-accent/30 transition-colors"
                  />
                </motion.div>

                {/* Experience Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="font-bold text-xl text-primary group-hover:text-accent transition-colors">
                      {item.role}
                    </h3>
                    <time className="text-sm text-accent font-medium bg-accent/10 px-3 py-1 rounded-full">
                      {item.period}
                    </time>
                  </div>
                  
                  <p className="font-semibold text-gray-800 mb-3">
                    {item.company}
                  </p>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Experience Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12 p-6 bg-white rounded-xl border border-gray-100"
        >
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Throughout my career, I've had the opportunity to work on diverse projects and collaborate with talented teams. 
            I'm always eager to take on new challenges and contribute to meaningful solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection; 