// Removed framer-motion to eliminate initial loading animations
import { education } from '../data/mockData';

const EducationSection = () => {
  return (
    <section id="education" className="py-16 px-8 bg-white">
      <div className="max-w-4xl mx-auto">
                  <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12 text-primary">
          My Education
        </h2>

        <div className="space-y-8">
          {education.map((edu) => (
            <article
                             key={`${edu.institution}-${edu.degree}`}
                className="group bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-accent/30 hover:shadow-md transition-all duration-300"
              >
              <div className="flex gap-6 items-start">
                {/* Institution Logo */}
                                 <div className="flex-shrink-0">
                  <img
                    src={edu.logoUrl}
                    alt={`${edu.institution} logo`}
                    className="w-16 h-16 object-contain rounded-lg bg-white p-2 border border-gray-300 group-hover:border-accent/30 transition-colors"
                  />
                </div>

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
                    {edu.details.map((detail) => (
                      <li
                                                 key={detail}
                          className="flex items-start text-gray-600"
                        >
                        <span className="w-2 h-2 bg-accent rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        <span className="leading-relaxed hover:text-accent transition-colors">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Education Summary */}
                 <div className="text-center mt-12 p-6 bg-gray-50 rounded-xl border border-gray-200">
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            My educational background has provided me with a strong foundation in computer science principles, 
            which I continue to build upon through continuous learning and practical experience.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EducationSection; 