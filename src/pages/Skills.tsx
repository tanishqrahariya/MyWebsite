import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaPaintBrush, FaDatabase, FaServer, FaCheckCircle } from 'react-icons/fa';

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'design', name: 'Design' },
    { id: 'other', name: 'Other' }
  ];

  const skills = [
    {
      id: 1,
      name: 'HTML5',
      level: 95,
      category: 'frontend',
      icon: 'https://img.icons8.com/color/96/000000/html-5--v1.png'
    },
    {
      id: 2,
      name: 'CSS3',
      level: 90,
      category: 'frontend',
      icon: 'https://img.icons8.com/color/96/000000/css3.png'
    },
    {
      id: 3,
      name: 'JavaScript',
      level: 85,
      category: 'frontend',
      icon: 'https://img.icons8.com/color/96/000000/javascript.png'
    },
    {
      id: 4,
      name: 'React',
      level: 80,
      category: 'frontend',
      icon: 'https://img.icons8.com/color/96/000000/react-native.png'
    },
    {
      id: 5,
      name: 'Node.js',
      level: 75,
      category: 'backend',
      icon: 'https://img.icons8.com/color/96/000000/nodejs.png'
    },
    {
      id: 6,
      name: 'Express',
      level: 70,
      category: 'backend',
      icon: 'https://img.icons8.com/color/96/000000/express-js.png'
    },
    {
      id: 7,
      name: 'MongoDB',
      level: 65,
      category: 'backend',
      icon: 'https://img.icons8.com/color/96/000000/mongodb.png'
    },
    {
      id: 8,
      name: 'Figma',
      level: 60,
      category: 'design',
      icon: 'https://img.icons8.com/color/96/000000/figma.png'
    },
    {
      id: 9,
      name: 'Git',
      level: 85,
      category: 'other',
      icon: 'https://img.icons8.com/color/96/000000/git.png'
    },
    {
      id: 10,
      name: 'TypeScript',
      level: 75,
      category: 'frontend',
      icon: 'https://img.icons8.com/color/96/000000/typescript.png'
    },
    {
      id: 11,
      name: 'SASS',
      level: 85,
      category: 'frontend',
      icon: 'https://img.icons8.com/color/96/000000/sass.png'
    },
    {
      id: 12,
      name: 'SQL',
      level: 70,
      category: 'backend',
      icon: 'https://img.icons8.com/color/96/000000/sql.png'
    }
  ];

  const filteredSkills = activeCategory === 'all'
    ? skills
    : skills.filter(skill => skill.category === activeCategory);

  return (
    <div className="skills section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>

        <div className="skills-container">
          <div className="skills-header" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
              <p style={{ color: 'var(--primary-color)', fontWeight: '600', marginBottom: '0.5rem' }}>Skills & Expertise</p>
              <h2 style={{ margin: 0 }}>Tools, frameworks, and data skills I use every day.</h2>
              <p style={{ marginTop: '0.75rem', opacity: 0.8 }}>I design and build efficient, accessible products and create data-driven systems with performance and reliability in mind.</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80" alt="Skills illustration" style={{ width: '100%', maxWidth: '320px', borderRadius: '16px', boxShadow: '0 15px 35px rgba(0,0,0,0.25)' }} />
            </div>
          </div>

          <div className="skills-intro">
            <p>
              Here are the technologies and tools I've worked with. I'm constantly learning and adding new skills to my repertoire.
            </p>
          </div>

          <div className="skills-categories">
            {categories.map(category => (
              <div
                key={category.id}
                className={`skills-categories-item ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </div>
            ))}
          </div>

          <motion.div
            className="skills-grid"
            key={activeCategory} // Add key to force re-render when category changes
            initial="hidden"
            animate="visible" // Change from whileInView to animate
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              },
              hidden: {}
            }}
          >
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                className="skills-card"
                variants={{
                  visible: { opacity: 1, y: 0, rotateY: 0 },
                  hidden: { opacity: 0, y: 50, rotateY: -10 }
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 12,
                  delay: index * 0.05
                }}
                whileHover={{
                  y: -10,
                  boxShadow: "0 15px 30px var(--shadow-color)",
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                <motion.div
                  className="skills-card-icon"
                  whileHover={{
                    rotate: [0, -10, 10, -10, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  <img src={skill.icon} alt={skill.name} />
                </motion.div>
                <h3 className="skills-card-title">{skill.name}</h3>
                <div className="skills-card-level">
                  <div className="skills-card-level-bar">
                    <motion.div
                      className="skills-card-level-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{
                        duration: 1.5,
                        delay: 0.3,
                        ease: "easeOut"
                      }}
                    ></motion.div>
                  </div>
                  <div className="skills-card-level-text">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="skills-experience">
            <h3 className="skills-experience-title">Work Experience</h3>

            <motion.div
              className="skills-experience-grid"
              key={`experience-grid-${activeCategory}`} // Add key to force re-render
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.2
                  }
                },
                hidden: {}
              }}
            >
              <motion.div
                className="skills-experience-card"
                variants={{
                  visible: { opacity: 1, x: 0 },
                  hidden: { opacity: 0, x: -50 }
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 12
                }}
                whileHover={{
                  y: -10,
                  boxShadow: "0 15px 30px var(--shadow-color)",
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                <div className="skills-experience-card-header">
                  <motion.div
                    className="skills-experience-card-header-icon"
                    whileHover={{
                      scale: 1.2,
                      rotate: 360,
                      transition: { duration: 0.5 }
                    }}
                  >
                    <FaCode />
                  </motion.div>
                  <div className="skills-experience-card-header-info">
                    <h3>Frontend Development</h3>
                    <p>3+ Years Experience</p>
                  </div>
                </div>
                <div className="skills-experience-card-body">
                  <ul>
                    {['Building responsive websites using HTML, CSS, and JavaScript',
                      'Developing single-page applications with React',
                      'Implementing state management with Redux',
                      'Creating animations and interactive UI elements'].map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + (index * 0.1) }}
                      >
                        <FaCheckCircle />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <motion.div
                className="skills-experience-card"
                variants={{
                  visible: { opacity: 1, x: 0 },
                  hidden: { opacity: 0, x: -50 }
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 12
                }}
                whileHover={{
                  y: -10,
                  boxShadow: "0 15px 30px var(--shadow-color)",
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                <div className="skills-experience-card-header">
                  <motion.div
                    className="skills-experience-card-header-icon"
                    whileHover={{
                      scale: 1.2,
                      rotate: 360,
                      transition: { duration: 0.5 }
                    }}
                  >
                    <FaServer />
                  </motion.div>
                  <div className="skills-experience-card-header-info">
                    <h3>ML Engineering</h3>
                    <p>2+ Years Experience</p>
                  </div>
                </div>
                <div className="skills-experience-card-body">
                  <ul>
                    {['Developing machine learning models in Python',
                      'Training and tuning models with scikit-learn and TensorFlow',
                      'Deploying ML services with APIs and cloud infrastructure',
                      'Monitoring model performance and retraining pipelines'].map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + (index * 0.1) }}
                      >
                        <FaCheckCircle />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <motion.div
                className="skills-experience-card"
                variants={{
                  visible: { opacity: 1, x: 0 },
                  hidden: { opacity: 0, x: -50 }
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 12
                }}
                whileHover={{
                  y: -10,
                  boxShadow: "0 15px 30px var(--shadow-color)",
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                <div className="skills-experience-card-header">
                  <motion.div
                    className="skills-experience-card-header-icon"
                    whileHover={{
                      scale: 1.2,
                      rotate: 360,
                      transition: { duration: 0.5 }
                    }}
                  >
                    <FaPaintBrush />
                  </motion.div>
                  <div className="skills-experience-card-header-info">
                    <h3>UI/UX Design</h3>
                    <p>1+ Years Experience</p>
                  </div>
                </div>
                <div className="skills-experience-card-body">
                  <ul>
                    {['Creating wireframes and prototypes',
                      'Designing user interfaces with Figma',
                      'Implementing responsive designs',
                      'Conducting user research and usability testing'].map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + (index * 0.1) }}
                      >
                        <FaCheckCircle />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
