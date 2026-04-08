import React, { useState } from 'react';
import ProjectCarousel from '../components/ProjectCarousel';
import ProjectsGrid from '../components/ProjectsGrid';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All' },
    { id: 'web', name: 'Web' },
    { id: 'mobile', name: 'Mobile' },
    { id: 'design', name: 'Design' }
  ];

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Website',
      description: 'A full-stack e-commerce website with user authentication, product catalog, cart functionality, and payment integration.',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      category: 'web',
      tags: ['React', 'Node.js', 'MongoDB', 'Express'],
      github: 'https://github.com/',
      demo: 'https://example.com/'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A task management application that helps users organize their tasks, set priorities, and track progress.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
      category: 'web',
      tags: ['React', 'Redux', 'Firebase'],
      github: 'https://github.com/',
      demo: 'https://example.com/'
    },
    {
      id: 3,
      title: 'Weather Forecast App',
      description: 'A mobile application that provides real-time weather forecasts based on the user\'s location.',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      category: 'mobile',
      tags: ['React Native', 'API Integration'],
      github: 'https://github.com/',
      demo: 'https://example.com/'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'A responsive portfolio website showcasing my skills, projects, and experience.',
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=2064&q=80',
      category: 'web',
      tags: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/',
      demo: 'https://example.com/'
    },
    {
      id: 5,
      title: 'Restaurant Website Design',
      description: 'A modern and elegant website design for a restaurant, including menu, reservation system, and contact information.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      category: 'design',
      tags: ['Figma', 'UI/UX'],
      github: 'https://github.com/',
      demo: 'https://example.com/'
    },
    {
      id: 6,
      title: 'Chat Application',
      description: 'A real-time chat application with features like group chats, direct messages, and file sharing.',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80',
      category: 'web',
      tags: ['React', 'Socket.io', 'Node.js'],
      github: 'https://github.com/',
      demo: 'https://example.com/'
    },
    {
      id: 7,
      title: 'Fitness Tracking App',
      description: 'A mobile application for tracking workouts, nutrition, and fitness goals with personalized recommendations.',
      image: 'https://images.unsplash.com/photo-1510016177406-c25fe02ae3d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      category: 'mobile',
      tags: ['Flutter', 'Firebase', 'Health API'],
      github: 'https://github.com/',
      demo: 'https://example.com/'
    },
    {
      id: 8,
      title: 'E-Learning Platform Design',
      description: 'A comprehensive UI/UX design for an e-learning platform with course management, student dashboard, and interactive learning tools.',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80',
      category: 'design',
      tags: ['Adobe XD', 'Prototyping', 'User Research'],
      github: 'https://github.com/',
      demo: 'https://example.com/'
    },
    {
      id: 9,
      title: 'Travel Companion App',
      description: 'A mobile app that helps travelers plan trips, discover local attractions, and navigate unfamiliar places with offline maps.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2021&q=80',
      category: 'mobile',
      tags: ['React Native', 'Maps API', 'Geolocation'],
      github: 'https://github.com/',
      demo: 'https://example.com/'
    },
    {
      id: 10,
      title: 'Smart Home Dashboard Design',
      description: 'A modern interface design for controlling smart home devices with intuitive controls and data visualization.',
      image: 'https://images.unsplash.com/photo-1558002038-1055e2e28cd0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      category: 'design',
      tags: ['Figma', 'IoT', 'Dashboard Design'],
      github: 'https://github.com/',
      demo: 'https://example.com/'
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  // No longer needed as we're using the custom carousel

  return (
    <div className="projects section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>

        <div className="projects-intro">
          <p>
            Here are some of the projects I've worked on. Each project represents a unique challenge and solution.
          </p>
        </div>

        <div className="projects-filters">
          {filters.map(filter => (
            <div
              key={filter.id}
              className={`projects-filters-item ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.name}
            </div>
          ))}
        </div>
      </div>

      <div className="projects-carousel-container">
        <ProjectCarousel projects={filteredProjects} />
      </div>

      <div className="container">
        <motion.div
          className="projects-grid-section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="projects-section-title">All Projects</h2>
          <p className="projects-section-subtitle">Browse through all my projects in detail</p>
          <ProjectsGrid projects={filteredProjects} />
        </motion.div>

        <div className="projects-more">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            View More on GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;
