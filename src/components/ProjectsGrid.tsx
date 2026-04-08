import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  github: string;
  demo: string;
}

interface ProjectsGridProps {
  projects: Project[];
}

const ProjectsGrid: React.FC<ProjectsGridProps> = ({ projects }) => {
  // Handle empty projects array
  if (projects.length === 0) {
    return (
      <div className="projects-grid-empty">
        <h3>No projects found in this category</h3>
        <p>Please try another category or check back later.</p>
      </div>
    );
  }

  return (
    <div className="projects-grid">
      {projects.map((project, index) => (
        <motion.div
          key={project.id}
          className="projects-grid-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: index * 0.1,
            ease: [0.175, 0.885, 0.32, 1.275]
          }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="projects-grid-card-image">
            <img src={project.image} alt={project.title} />
            <div className="projects-grid-card-overlay">
              <div className="projects-grid-card-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View code on GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View live demo"
                >
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>
          </div>
          <div className="projects-grid-card-content">
            <div className="projects-grid-card-tags">
              {project.tags.map((tag, tagIndex) => (
                <span key={tagIndex}>{tag}</span>
              ))}
            </div>
            <h3 className="projects-grid-card-title">{project.title}</h3>
            <p className="projects-grid-card-description">{project.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ProjectsGrid;
