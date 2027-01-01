'use client';

import { useEffect } from 'react';
import { Home, BookOpen, Brain, Bot, Award, Mail, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { useSectionScroll } from '@/hooks/useSectionScroll';

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const currentSection = useSectionScroll();

  useEffect(() => {
    // Force dark mode for this theme initially
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }, []);

  // Same order as the home page sections in useSectionScroll.
  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Publications', href: '/publications', icon: BookOpen },
    { name: 'Research', href: '/#research', icon: Brain },
    { name: 'Experience', href: '/#experience', icon: Briefcase },
    { name: 'Robotics', href: '/robotics', icon: Bot },
    { name: 'Achievements', href: '/achievements', icon: Award },
    { name: 'Contact', href: '/#contact', icon: Mail },
  ];

  // On the home page, highlight the section in view; elsewhere, the current page.
  const isActive = (href: string, index: number) =>
    pathname === '/' ? index === currentSection : pathname === href.replace('/#', '/');

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#')) {
      if (pathname === '/') {
        const element = document.querySelector(href.substring(1));
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push(href);
      }
    } else {
      router.push(href);
    }
  };

  return (
    <div className="fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-1 md:gap-2 px-2 md:px-4 py-2 md:py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-blue-900/20"
      >
        {navItems.map((item, index) => (
          <div key={item.name} className="relative group">
            <button
              onClick={() => handleNavClick(item.href)}
              aria-label={item.name}
              className={`p-2 md:p-3 rounded-xl transition-all duration-300 ${isActive(item.href, index)
                ? 'bg-blue-600/20 text-blue-400'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
            >
              <item.icon className="w-4 h-4 md:w-5 md:h-5" />
            </button>

            {/* Tooltip */}
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 border border-white/10 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {item.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
