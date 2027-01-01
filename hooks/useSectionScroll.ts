'use client';

import { useEffect, useState } from 'react';

export function useSectionScroll() {
  const [currentSection, setCurrentSection] = useState(0);

  useEffect(() => {
    // Page order, with each section's position in the menus
    const sections: [id: string, menuIndex: number][] = [
      ['hero', 0],
      ['research', 1],
      ['publications', 2],
      ['interests', 1], // also research
      ['experience', 3],
      ['robotics', 4],
      ['achievements', 5],
      ['contact', 6],
    ];

    // Update current section based on actual scroll position
    const updateCurrentSection = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i][0]);
        if (element && element.offsetTop <= scrollPosition) {
          setCurrentSection(sections[i][1]);
          break;
        }
      }
    };

    // Initial section detection
    updateCurrentSection();

    // Update on scroll
    window.addEventListener('scroll', updateCurrentSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateCurrentSection);
    };
  }, []);

  return currentSection;
}
