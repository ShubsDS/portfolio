// Removed framer-motion to eliminate initial loading animations
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../data/mockData';

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-16 px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12 text-primary">
          My Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-accent/20"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={project.imageUrl}
                  alt={`Screenshot of ${project.title}`}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>

                {/* Project Links */}
                <div className="flex gap-4 pt-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                                         className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                    >
                    <Github size={18} />
                    GitHub
                  </a>
                  
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                                         className="inline-flex items-center gap-2 px-4 py-2 border-2 border-accent text-accent rounded-lg hover:bg-accent hover:text-white transition-colors font-medium"
                    >
                    <ExternalLink size={18} />
                    Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View More Projects Link */}
                 <div className="text-center mt-12">
          <a
            href="https://github.com/shubhrangshu"
            target="_blank"
            rel="noopener noreferrer"
                         className="inline-flex items-center gap-2 px-6 py-3 text-accent border-2 border-accent rounded-lg hover:bg-accent hover:text-white transition-all duration-200 font-medium"
            >
            <Github size={20} />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection; 