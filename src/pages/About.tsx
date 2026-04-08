import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaCalendarAlt, FaGraduationCap, FaBriefcase, FaMapMarkedAlt, FaCompass } from 'react-icons/fa';
import tanishqProfile from '../assets/images/tanishq-profile.jpeg';

const About: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(-1);
  const timelineControls = useAnimation();
  const mapPathControls = useAnimation();

  // Timeline animation sequence
  useEffect(() => {
    const animateTimeline = async () => {
      // Start the map path animation
      await mapPathControls.start({ pathLength: 1, transition: { duration: 2, ease: "easeInOut" } });

      // Animate each timeline item one by one
      for (let i = 0; i < 3; i++) {
        setActiveIndex(i);
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    };

    // Start the animation sequence after a short delay
    const timer = setTimeout(() => {
      animateTimeline();
    }, 1000);

    return () => clearTimeout(timer);
  }, [mapPathControls]);

  return (
    <div className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-content">
          <motion.div
            className="about-content-image"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img src={tanishqProfile} alt="Tanishq's Profile" />
          </motion.div>

          <motion.div
            className="about-content-info"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="about-content-info-title">Who am I?</h3>
            <div className="about-content-info-description">
              <p>
                I am Tanishq, a passionate web developer with a strong focus on creating
                user-friendly and visually appealing web applications. With several years of experience
                in the field, I have developed a deep understanding of various web technologies and frameworks.
              </p>
              <p>
                My journey in web development began during my college years, and since then,
                I have been continuously learning and improving my skills to stay up-to-date with
                the latest trends and technologies in the industry.
              </p>
            </div>

            <div className="about-content-info-details">
              <div className="about-content-info-details-item">
                <FaEnvelope />
                <p><span>Email:</span> your.email@example.com</p>
              </div>
              <div className="about-content-info-details-item">
                <FaMapMarkerAlt />
                <p><span>Location:</span> Jaipur, Rajasthan, India</p>
              </div>
              <div className="about-content-info-details-item">
                <FaCalendarAlt />
                <p><span>Birthday:</span> January 1, 1990</p>
              </div>
              <div className="about-content-info-details-item">
                <FaGraduationCap />
                <p><span>Degree:</span> Bachelor's in Computer Science</p>
              </div>
            </div>

            <div className="about-content-info-cta">
              <a href="/resume.pdf" className="btn btn-primary" download>
                Download CV
              </a>
            </div>
          </motion.div>
        </div>

        <div className="about-timeline">
          <motion.h3
            className="about-timeline-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              className="map-scroll-left"
              initial={{ rotate: -5, x: -20, opacity: 0 }}
              animate={{ rotate: -5, x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
            My Journey <FaMapMarkedAlt className="map-icon" />
            <motion.span
              className="map-scroll-right"
              initial={{ rotate: 5, x: 20, opacity: 0 }}
              animate={{ rotate: 5, x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </motion.h3>

          <div className="about-timeline-container">
            {/* Decorative compass rose */}
            <motion.div
              className="treasure-map-compass"
              initial={{ opacity: 0, rotate: -30 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              <div className="compass-n">N</div>
              <div className="compass-e">E</div>
              <div className="compass-s">S</div>
              <div className="compass-w">W</div>
            </motion.div>

            {/* Decorative islands */}
            <motion.div
              className="treasure-map-island island-1"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.7, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            />

            <motion.div
              className="treasure-map-island island-2"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.7, scale: 1 }}
              transition={{ delay: 1.5, duration: 0.5 }}
            />
            {/* Treasure map path */}
            <svg className="treasure-map-path" viewBox="0 0 100 350" preserveAspectRatio="none">
              <motion.path
                d="M50,0 Q60,50 40,100 Q30,150 60,200 Q70,250 50,300 Q40,325 50,350"
                initial={{ pathLength: 0, opacity: 0.8 }}
                animate={mapPathControls}
                stroke="var(--primary-color)"
                strokeWidth="4"
                strokeDasharray="6,4"
                fill="none"
                strokeLinecap="round"
              />
              {/* Small X marks along the path */}
              <motion.path
                d="M60,50 L65,45 M55,55 L65,45 M40,100 L45,95 M35,105 L45,95 M60,200 L65,195 M55,205 L65,195"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                stroke="var(--primary-color)"
                strokeWidth="2"
                fill="none"
              />


              {/* Treasure chest at the end */}
              <motion.path
                d="M40,340 L60,340 L60,350 L40,350 Z M40,340 L45,335 L55,335 L60,340"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 0.5 }}
                stroke="var(--primary-color)"
                strokeWidth="2"
                fill="none"
              />
            </svg>

            {/* Timeline items */}
            <motion.div
              className={`about-timeline-item ${activeIndex >= 0 ? 'active' : ''}`}
              initial={{ opacity: 0, x: -50 }}
              animate={activeIndex >= 0 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                className="about-timeline-item-dot"
                initial={{ scale: 0 }}
                animate={activeIndex >= 0 ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <FaCompass className="compass-icon" />
              </motion.div>
              <motion.div
                className="about-timeline-content treasure-item"
                initial={{ opacity: 0, y: 20 }}
                animate={activeIndex >= 0 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <span className="about-timeline-content-date">2020 - Present</span>
                <h3 className="about-timeline-content-title">Senior Web Developer</h3>
                <h4 className="about-timeline-content-subtitle">Company Name</h4>
                <p className="about-timeline-content-description">
                  Leading the development of web applications using React, Node.js, and other modern technologies.
                  Working closely with designers and product managers to deliver high-quality products.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              className={`about-timeline-item ${activeIndex >= 1 ? 'active' : ''}`}
              initial={{ opacity: 0, x: 50 }}
              animate={activeIndex >= 1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                className="about-timeline-item-dot"
                initial={{ scale: 0 }}
                animate={activeIndex >= 1 ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <FaCompass className="compass-icon" />
              </motion.div>
              <motion.div
                className="about-timeline-content treasure-item"
                initial={{ opacity: 0, y: 20 }}
                animate={activeIndex >= 1 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <span className="about-timeline-content-date">2018 - 2020</span>
                <h3 className="about-timeline-content-title">Web Developer</h3>
                <h4 className="about-timeline-content-subtitle">Company Name</h4>
                <p className="about-timeline-content-description">
                  Developed and maintained websites and web applications for various clients.
                  Implemented responsive designs and ensured cross-browser compatibility.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              className={`about-timeline-item ${activeIndex >= 2 ? 'active' : ''}`}
              initial={{ opacity: 0, x: -50 }}
              animate={activeIndex >= 2 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                className="about-timeline-item-dot"
                initial={{ scale: 0 }}
                animate={activeIndex >= 2 ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <FaCompass className="compass-icon" />
              </motion.div>
              <motion.div
                className="about-timeline-content treasure-item"
                initial={{ opacity: 0, y: 20 }}
                animate={activeIndex >= 2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <span className="about-timeline-content-date">2014 - 2018</span>
                <h3 className="about-timeline-content-title">Bachelor's in Computer Science</h3>
                <h4 className="about-timeline-content-subtitle">University Name</h4>
                <p className="about-timeline-content-description">
                  Studied computer science with a focus on web development and software engineering.
                  Participated in various coding competitions and hackathons.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
