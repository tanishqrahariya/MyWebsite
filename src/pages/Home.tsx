import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCode, FaPaintBrush, FaMobile, FaLaptopCode } from 'react-icons/fa';
import tanishqProfile from '../assets/images/tanishq-profile.jpeg';
import Typed from 'typed.js';

const Home: React.FC = () => {
  const typedRef = useRef<HTMLSpanElement>(null);
  const typed = useRef<Typed | null>(null);

  useEffect(() => {
    if (typedRef.current) {
      typed.current = new Typed(typedRef.current, {
        strings: ['Web Developer', 'Machine Learning Enthusiast'],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 1500,
        loop: true,
        showCursor: true,
        cursorChar: '|',
        autoInsertCss: true,
      });
    }

    return () => {
      // Destroy Typed instance on unmounting to prevent memory leaks
      if (typed.current) {
        typed.current.destroy();
      }
    };
  }, []);

  return (
    <div className="home">
      <section className="home-hero">
        <div className="container">
          <motion.div
            className="home-hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="home-hero-content-subtitle">Hello, I'm</h3>
            <h1 className="home-hero-content-title">
              <span>Tanishq Rahariya</span>
            </h1>
            <h2 className="home-hero-content-profession">
              <span ref={typedRef}></span>
            </h2>
            <p className="home-hero-content-description">
              A passionate developer focused on creating innovative and user-friendly web applications.
            </p>
            <p className="home-hero-content-description">
               GATE qualified in CS & DA (2026).
            </p>
            <div className="home-hero-content-cta">
              <Link to="/contact" className="btn btn-primary">
                Contact Me
              </Link>
              <Link to="/projects" className="btn btn-outline">
                View Projects
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="home-hero-image"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.img
              src={tanishqProfile}
              alt="Tanishq's Profile"
              className="float"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          </motion.div>
        </div>
      </section>

      <section className="home-services section">
        <div className="container">
          <h2 className="section-title">What I Do</h2>

          <motion.div
            className="home-services-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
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
              className="home-services-card"
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 50 }
              }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10
              }}
              whileHover={{
                y: -10,
                boxShadow: "0 15px 30px var(--shadow-color)",
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <div className="home-services-card-icon pulse">
                <FaCode />
              </div>
              <h3 className="home-services-card-title">Web Development</h3>
              <p className="home-services-card-description">
                I create responsive and dynamic websites using modern technologies like React, Node.js, and more.
              </p>
            </motion.div>

            <motion.div
              className="home-services-card"
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 50 }
              }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10
              }}
              whileHover={{
                y: -10,
                boxShadow: "0 15px 30px var(--shadow-color)",
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <div className="home-services-card-icon pulse">
                <FaPaintBrush />
              </div>
              <h3 className="home-services-card-title">UI/UX Design</h3>
              <p className="home-services-card-description">
                I design beautiful and intuitive user interfaces that provide an excellent user experience.
              </p>
            </motion.div>

            <motion.div
              className="home-services-card"
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 50 }
              }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10
              }}
              whileHover={{
                y: -10,
                boxShadow: "0 15px 30px var(--shadow-color)",
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <div className="home-services-card-icon pulse">
                <FaCode />
              </div>
              <h3 className="home-services-card-title">Machine Learning Developer</h3>
              <p className="home-services-card-description">
                I build intelligent systems using machine learning algorithms and data science techniques.
              </p>
            </motion.div>

            <motion.div
              className="home-services-card"
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 50 }
              }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10
              }}
              whileHover={{
                y: -10,
                boxShadow: "0 15px 30px var(--shadow-color)",
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <div className="home-services-card-icon pulse">
                <FaLaptopCode />
              </div>
              <h3 className="home-services-card-title">LeetCode Practice</h3>
              <p className="home-services-card-description">
                Solved 150+ problems on LeetCode. <a href="https://leetcode.com/u/8FkBAH4N6Q/" target="_blank" rel="noreferrer" style={{ color: 'blue' }}>View my profile</a>.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
