import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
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

interface ProjectCarouselProps {
  projects: Project[];
}

const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ projects }) => {
  const [transitionClass, setTransitionClass] = useState('');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const autoNextRef = useRef<NodeJS.Timeout | null>(null);

  const timeRunning = 3000;
  const timeAutoNext = 7000;

  const [currentIndex, setCurrentIndex] = useState(0);

  // Add a state to trigger animation resets
  const [animationKey, setAnimationKey] = useState(0);

  const showSlider = (type: 'next' | 'prev') => {
    // Safety check - don't proceed if there are no projects
    if (projects.length === 0) {
      return;
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (autoNextRef.current) {
      clearTimeout(autoNextRef.current);
      autoNextRef.current = null;
    }

    // Reset animations by changing the key
    setAnimationKey(prev => prev + 1);

    if (type === 'next') {
      setCurrentIndex(prevIndex =>
        prevIndex === projects.length - 1 ? 0 : prevIndex + 1
      );
      setTransitionClass('next');
    } else {
      setCurrentIndex(prevIndex =>
        prevIndex === 0 ? projects.length - 1 : prevIndex - 1
      );
      setTransitionClass('prev');
    }

    timeoutRef.current = setTimeout(() => {
      setTransitionClass('');
    }, timeRunning);

    // Only set up auto-advance if we have multiple projects
    if (projects.length > 1) {
      autoNextRef.current = setTimeout(() => {
        showSlider('next');
      }, timeAutoNext);
    }
  };

  // Reset currentIndex when projects change
  useEffect(() => {
    // Reset state
    setCurrentIndex(0);
    setAnimationKey(prev => prev + 1);
    setTransitionClass('');

    // Clear any existing timers
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (autoNextRef.current) {
      clearTimeout(autoNextRef.current);
      autoNextRef.current = null;
    }

    // Only start auto-advance if we have multiple projects
    if (projects.length > 1) {
      const timer = setTimeout(() => {
        if (projects.length > 1) { // Double-check projects length before calling showSlider
          showSlider('next');
        }
      }, timeAutoNext);

      autoNextRef.current = timer;
    }

    return () => {
      // Clean up timers on unmount or when projects change
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (autoNextRef.current) {
        clearTimeout(autoNextRef.current);
        autoNextRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects, timeAutoNext]); // Intentionally omitting showSlider from dependencies to avoid infinite loop

  // Check if projects array is empty
  if (projects.length === 0) {
    return (
      <div className="carousel empty-carousel">
        <div className="empty-message">
          <h3>No projects found in this category</h3>
          <p>Please try another category or check back later.</p>
        </div>
      </div>
    );
  }

  // Safety check for currentIndex
  const safeIndex = projects.length > 0 ?
    (currentIndex >= 0 && currentIndex < projects.length ? currentIndex : 0) : 0;

  // Get current project safely
  const currentProject = projects[safeIndex];

  return (
    <div className="carousel">
      <div className={`list ${transitionClass}`}>
        <div className="item">
          <img
            src={currentProject.image}
            alt={currentProject.title}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
          <div className="content" key={animationKey}>
            <div className="author">
              {currentProject.category.toUpperCase()}
            </div>
            <div className="title">
              {currentProject.title.toUpperCase()}
            </div>
            <div className="topic">
              {currentProject.tags[0].toUpperCase()}
            </div>
            <div className="des">
              {currentProject.description}
            </div>
            <div className="buttons">
              <Button
                variant="default"
                className="bg-[#eee] text-black tracking-[3px] font-medium"
                onClick={() => window.open(currentProject.github, '_blank')}
              >
                <FaGithub className="mr-2" /> CODE
              </Button>
              <Button
                variant="outline"
                className="bg-transparent border-white text-white tracking-[3px] font-medium"
                onClick={() => window.open(currentProject.demo, '_blank')}
              >
                <FaExternalLinkAlt className="mr-2" /> DEMO
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Only show navigation buttons if there's more than one project */}
      {projects.length > 1 && (
        <>
          <Button
            onClick={() => showSlider('prev')}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white border-0 w-12 h-12 rounded-full flex items-center justify-center"
            aria-label="Previous project"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </Button>
          <Button
            onClick={() => showSlider('next')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white border-0 w-12 h-12 rounded-full flex items-center justify-center"
            aria-label="Next project"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </Button>

          {/* Pagination dots */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
            {projects.map((_, index) => (
              <button
                type="button"
                key={index}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? 'bg-white' : 'bg-white/50'
                }`}
                onClick={() => {
                  // Move to this slide
                  setCurrentIndex(index);
                  setTransitionClass(index > currentIndex ? 'next' : 'prev');

                  // Reset animations by changing the key
                  setAnimationKey(prev => prev + 1);

                  // Reset transition class after animation
                  timeoutRef.current = setTimeout(() => {
                    setTransitionClass('');
                  }, timeRunning);

                  // Reset auto-advance timer
                  if (autoNextRef.current) {
                    clearTimeout(autoNextRef.current);
                  }
                  autoNextRef.current = setTimeout(() => {
                    showSlider('next');
                  }, timeAutoNext);
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectCarousel;
