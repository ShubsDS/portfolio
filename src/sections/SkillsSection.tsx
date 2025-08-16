// Removed framer-motion to eliminate initial loading animations
import { skillCategories, practices, tools } from '../data/mockData';

const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
                 <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12 text-primary">
          My Skills
        </h2>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {skillCategories.map((category) => (
            <div
                             key={category.name}
                className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
              <h3 className="font-bold text-xl mb-4 text-primary text-center">
                {category.name}
              </h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li
                                         key={skill}
                      className="flex items-center text-gray-700"
                    >
                    <span className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></span>
                    <span className="hover:text-accent transition-colors">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Practices and Tools Section */}
                 <div className="bg-gray-100 rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Practices */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-primary">
                Practices
              </h3>
              <ul className="space-y-2">
                {practices.map((practice) => (
                  <li
                                         key={practice}
                      className="flex items-center text-gray-700"
                    >
                    <span className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></span>
                    <span className="hover:text-accent transition-colors">{practice}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-primary">
                Tools
              </h3>
              <ul className="space-y-2">
                {tools.map((tool) => (
                  <li
                                         key={tool}
                      className="flex items-center text-gray-700"
                    >
                    <span className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></span>
                    <span className="hover:text-accent transition-colors">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Skills Summary */}
                 <div className="text-center mt-12">
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            I'm passionate about learning new technologies and continuously improving my skills. 
            My experience spans across the full stack, with a focus on building scalable and maintainable solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection; 