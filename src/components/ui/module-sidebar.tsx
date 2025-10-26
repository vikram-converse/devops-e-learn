'use client';

import { useState, useEffect } from 'react';
import { Module } from '@/data/modules';
import { ChevronRight, BookOpen, Menu, X } from 'lucide-react';

interface ModuleSidebarProps {
  module: Module;
}

export function ModuleSidebar({ module }: ModuleSidebarProps) {
  const [activeSection, setActiveSection] = useState<number>(0);
  const [isOpen, setIsOpen] = useState(false);

  // Extract sections from content
  const sections = module.content
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.type === 'section')
    .map(({ item, index }) => ({
      heading: item.heading || '',
      index,
    }));

  // Handle scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(({ index }) => 
        document.getElementById(`section-${index}`)
      );

      const scrollPosition = window.scrollY + 100;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const element = sectionElements[i];
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].index);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = (index: number) => {
    const element = document.getElementById(`section-${index}`);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 bg-accent text-white p-3 rounded-full shadow-lg glass-effect"
        aria-label="Toggle sidebar"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-20 left-0 h-[calc(100vh-5rem)] lg:h-[calc(100vh-6rem)]
          w-72 glass-effect border-r border-border p-4 overflow-y-auto
          transition-transform duration-300 z-40
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="sticky top-0 bg-gray-900/95 backdrop-blur-sm pb-3 mb-3 border-b border-border/50">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-5 h-5 text-accent" />
            <h3 className="font-bold text-accent">Table of Contents</h3>
          </div>
          <p className="text-xs text-gray-400">{sections.length} sections</p>
        </div>

        <nav className="space-y-1">
          {sections.map(({ heading, index }, i) => {
            const isActive = activeSection === index;
            // Remove emoji and clean up heading for display
            const cleanHeading = heading.replace(/^[^\w\s]+\s*/, '');
            
            return (
              <button
                key={index}
                onClick={() => scrollToSection(index)}
                className={`
                  w-full text-left px-3 py-2 rounded-lg transition-all duration-200
                  flex items-start gap-2 group
                  ${
                    isActive
                      ? 'bg-accent/20 text-accent border-l-2 border-accent'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 border-l-2 border-transparent'
                  }
                `}
              >
                <ChevronRight
                  className={`w-4 h-4 mt-0.5 flex-shrink-0 transition-transform ${
                    isActive ? 'text-accent rotate-90' : 'group-hover:translate-x-1'
                  }`}
                />
                <span className="text-sm leading-tight">{cleanHeading}</span>
              </button>
            );
          })}
        </nav>

        {/* Progress indicator */}
        <div className="mt-6 pt-6 border-t border-border/50">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
            <span>Progress</span>
            <span>{Math.round(((sections.findIndex(s => s.index === activeSection) + 1) / sections.length) * 100)}%</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-300"
              style={{
                width: `${((sections.findIndex(s => s.index === activeSection) + 1) / sections.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Quick stats */}
        <div className="mt-6 pt-6 border-t border-border/50">
          <h4 className="text-xs font-bold text-gray-400 mb-3">Module Stats</h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-400">Total Sections</span>
              <span className="text-accent font-bold">{sections.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Est. Read Time</span>
              <span className="text-accent font-bold">{Math.ceil(sections.length * 2)} min</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
