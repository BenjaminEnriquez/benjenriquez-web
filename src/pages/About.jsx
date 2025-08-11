import { useState, useEffect } from 'react';
import SkillIcon from '../components/SkillIcon';
import profileImage from '../assets/me.jpg';

const About = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen bg-white relative transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-16">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            About Me
          </h1>
          <div className="text-xl text-gray-600 font-mono">
            <span className="text-blue-600">$</span> whoami
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="bg-gray-100 rounded-3xl h-96 overflow-hidden border border-gray-200">
              <img 
                src={profileImage} 
                alt="Benjamin Enriquez Jr." 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900">
              Hi, I'm <span className="text-blue-600">Benjamin Enriquez Jr.</span>
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              I'm a dedicated developer with a passion for creating exceptional web experiences. 
              My journey in software development started with curiosity and has evolved into a 
              deep commitment to crafting clean, efficient, and user-friendly applications.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              I specialize in modern web technologies including React, JavaScript, and Node.js, 
              always staying current with the latest industry trends and best practices.
            </p>
            
            <div className="pt-4">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Technical Skills</h3>
              <div className="grid grid-cols-4 gap-4">
                {['JavaScript', 'React', 'Node.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Git', 'MongoDB'].map((skill) => (
                  <div 
                    key={skill} 
                    className="text-center group"
                  >
                    <div className="w-12 h-12 bg-white rounded-full mx-auto mb-2 flex items-center justify-center shadow-sm border border-gray-200 group-hover:shadow-md transition-shadow duration-200">
                      <SkillIcon skill={skill} />
                    </div>
                    <span className="text-gray-700 text-xs font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex space-x-4 pt-6">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                Download Resume
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:border-gray-400 transition-colors duration-200 font-medium">
                Contact Me
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            My Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Design Thinking",
                description: "I believe in user-centered design principles and creating interfaces that are both beautiful and functional. Every project starts with understanding the user's needs."
              },
              {
                title: "Clean Code",
                description: "Writing maintainable, scalable code is a priority. I follow best practices and modern development patterns to ensure long-term project success."
              },
              {
                title: "Continuous Learning",
                description: "The tech industry evolves rapidly, and I stay current with the latest tools, frameworks, and methodologies through constant learning and experimentation."
              },
              {
                title: "Collaboration",
                description: "Great products are built by great teams. I value open communication, feedback, and working together to achieve common goals."
              }
            ].map((approach, index) => (
              <div 
                key={approach.title}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {approach.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {approach.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;