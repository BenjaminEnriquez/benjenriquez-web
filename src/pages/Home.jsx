import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SkillIcon from '../components/SkillIcon';
import profileImage from '../assets/me.jpg';

const Home = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [currentCommand, setCurrentCommand] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  
  const commands = [
    '--full-stack --frontend',
    '--react --node.js',
    '--javascript --typescript',
    '--web --mobile'
  ];

  useEffect(() => {
    // Mark that user has visited and show preloader for 2 seconds
    sessionStorage.setItem('hasVisited', 'true');
    
    const timer = setTimeout(() => {
      setShowPreloader(false);
      setIsLoaded(true);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let timeout;
    const currentText = commands[currentCommand];
    
    if (isTyping) {
      if (displayText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 50);
      } else {
        setCurrentCommand((prev) => (prev + 1) % commands.length);
        setIsTyping(true);
      }
    }
    
    return () => clearTimeout(timeout);
  }, [displayText, isTyping, currentCommand, commands]);

  // Preloader component
  if (showPreloader) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex items-center justify-center min-h-screen">
        <div className="flex items-center justify-center space-x-6">
          <div className="text-9xl font-bold text-blue-600 preloader-bounce flex items-center justify-center">
            B
          </div>
          <div className="text-9xl font-bold text-gray-900 preloader-bounce flex items-center justify-center" style={{animationDelay: '300ms'}}>
            E
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-white relative transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Hero Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16">
            {/* Clean, minimal heading */}
            <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Benj Enriquez
            </h1>
            
            {/* Developer tagline with typing animation */}
            <div className="text-2xl text-gray-600 mb-8 font-mono h-8">
              <span className="text-blue-600">$</span> developer {displayText}
              <span className="animate-pulse">|</span>
            </div>
            
            {/* Clean description */}
            <p className="text-xl text-gray-700 max-w-3xl leading-relaxed mb-12">
              Building modern web applications with clean code and thoughtful design. 
              Passionate about creating exceptional user experiences through technology.
            </p>
            
            {/* Action buttons */}
            <div className="flex space-x-4">
              <Link to="/portfolio" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 inline-block">
                View Projects
              </Link>
              <Link to="/contact" className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-medium hover:border-gray-400 transition-colors duration-200 inline-block">
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Code snippet section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 rounded-xl p-6 font-mono text-sm overflow-hidden shadow-xl">
            <div className="flex items-center mb-4">
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <span className="ml-4 text-gray-400">developer.js</span>
            </div>
            <div className="space-y-1 text-gray-300">
              <div><span className="text-blue-400">const</span> <span className="text-yellow-300">developer</span> = {'{'}</div>
              <div className="ml-4"><span className="text-green-400">name</span>: <span className="text-orange-400">'Benj Enriquez'</span>,</div>
              <div className="ml-4"><span className="text-green-400">role</span>: <span className="text-orange-400">'Full Stack Developer'</span>,</div>
              <div className="ml-4"><span className="text-green-400">skills</span>: [<span className="text-orange-400">'React'</span>, <span className="text-orange-400">'Node.js'</span>, <span className="text-orange-400">'TypeScript'</span>],</div>
              <div className="ml-4"><span className="text-green-400">location</span>: <span className="text-orange-400">'Remote'</span></div>
              <div>{'}'};</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">About</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                I'm a dedicated developer with a passion for creating exceptional web experiences. 
                My journey in software development started with curiosity and has evolved into a 
                deep commitment to crafting clean, efficient, and user-friendly applications.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                I specialize in modern web technologies including React, JavaScript, and Node.js, 
                always staying current with the latest industry trends and best practices.
              </p>
              <div className="pt-4">
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                  Learn more about my experience →
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-64 h-64 bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
                <img 
                  src={profileImage} 
                  alt="Benj Enriquez" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Technologies</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['JavaScript', 'React', 'Node.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Git', 'MongoDB'].map((skill) => (
              <div 
                key={skill} 
                className="text-center group"
              >
                <div className="w-16 h-16 bg-white rounded-xl mx-auto mb-4 flex items-center justify-center shadow-sm border border-gray-200 group-hover:shadow-md transition-shadow duration-200">
                  <SkillIcon skill={skill} />
                </div>
                <span className="text-gray-700 text-sm font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-3xl p-12 border border-gray-200 shadow-sm">
            <h2 className="text-4xl font-bold mb-8 text-gray-900">
              Let's Work Together
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              I'm always interested in new opportunities and challenges. 
              Let's discuss how we can bring your ideas to life.
            </p>
            <Link to="/contact" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 inline-block">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;