import { useState, useEffect } from 'react';
import shophubImage from '../assets/shophub-ecommerce.png';
import virtucoreImage from '../assets/virtucore-website.png';

const Portfolio = () => {

  const projects = [
    {
      id: 1,
      title: "ShopHub E-Commerce Platform",
      description: "A modern full-stack e-commerce platform featuring secure checkout, product management, and user authentication",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      gradient: "from-purple-500 to-indigo-600",
      image: shophubImage,
      liveLink: "https://ecommerce.benjenriquez.com",
      sourceLink: "https://github.com/BenjaminEnriquez/ShopHub"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates",
      technologies: ["React", "Socket.io", "PostgreSQL"],
      gradient: "from-purple-400 to-pink-600",
      link: "#"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A responsive weather dashboard with location-based forecasts",
      technologies: ["React", "API Integration", "Chart.js"],
      gradient: "from-pink-400 to-blue-600",
      link: "#"
    },
    {
      id: 4,
      title: "Blog Platform",
      description: "A modern blog platform with content management system",
      technologies: ["React", "Node.js", "MySQL"],
      gradient: "from-blue-500 to-purple-500",
      link: "#"
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing my work and skills",
      technologies: ["React", "Tailwind CSS", "Vite"],
      gradient: "from-purple-500 to-pink-500",
      link: "#"
    },
    {
      id: 6,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media management",
      technologies: ["React", "D3.js", "Firebase"],
      gradient: "from-pink-500 to-blue-500",
      link: "#"
    },
    {
      id: 7,
      title: "VirtuCore Digital Solutions",
      description: "Professional business website for virtual assistant services with modern design and integrated consultation features",
      technologies: ["React", "Tailwind CSS", "Node.js", "Contact Forms"],
      gradient: "from-purple-600 to-blue-600",
      image: virtucoreImage,
      liveLink: "https://virtucoreoutsourcing.com",
      sourceLink: "https://github.com/BenjaminEnriquez/virtucoredigitalsolutions"
    }
  ];

  return (
    <div className="min-h-screen bg-white relative transition-opacity duration-1000 opacity-100">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-16">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            Portfolio
          </h1>
          <div className="text-xl text-gray-600 font-mono mb-6">
            <span className="text-blue-600">$</span> ls -la projects/
          </div>
          <p className="text-lg text-gray-700 max-w-2xl leading-relaxed">
            Here are some of the projects I've worked on, showcasing my skills in 
            web development and problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-white text-lg font-semibold">Preview</span>
                  )}
                </div>
                
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech) => (
                      <span 
                        key={tech} 
                        className="text-xs text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <a 
                      href={project.liveLink || project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium inline-block"
                    >
                      View Project
                    </a>
                    <a 
                      href={project.sourceLink || "#"} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:border-gray-400 transition-colors duration-200 text-sm font-medium inline-block"
                    >
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 max-w-md mx-auto">
            <p className="text-gray-700 mb-6 text-lg">
              Interested in seeing more of my work?
            </p>
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
              View All Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;