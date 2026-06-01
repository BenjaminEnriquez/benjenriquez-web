import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SkillIcon from '../components/SkillIcon';
import profileImage from '../assets/me.jpg';

const commands = [
  'build responsive products',
  'ship full-stack features',
  'design clean interfaces',
  'maintain scalable systems'
];

const highlights = [
  { label: 'Focus', value: 'Full-stack web' },
  { label: 'Location', value: 'Cebu City, PH' },
  { label: 'Work style', value: 'Remote ready' }
];

const featuredServices = [
  'React application development',
  'Node.js API implementation',
  'Business website builds',
  'Performance and maintenance'
];

const skills = ['JavaScript', 'React', 'Node.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Git', 'MongoDB'];

const Home = () => {
  const [currentCommand, setCurrentCommand] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let timeout;
    const currentText = commands[currentCommand];

    if (isTyping) {
      if (displayText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        }, 70);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 1400);
      }
    } else if (displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(displayText.slice(0, -1));
      }, 35);
    } else {
      setCurrentCommand((prev) => (prev + 1) % commands.length);
      setIsTyping(true);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isTyping, currentCommand]);

  return (
    <main className="min-h-screen bg-white">
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
              Available for web development projects
            </div>
            <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-7xl">
              Software engineer building practical web products.
            </h1>
            <div className="mt-6 min-h-8 text-base font-medium text-slate-600 sm:text-lg md:mt-8 md:text-xl">
              <span className="font-mono text-blue-600">$</span> {displayText}
              <span className="ml-1 animate-pulse text-blue-600">|</span>
            </div>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              I turn business ideas into modern websites, dashboards, and full-stack
              applications with clean UI, maintainable code, and reliable delivery.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700"
              >
                View Projects
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-200 sm:rounded-[2rem]">
              <img
                src={profileImage}
                alt="Benj Enriquez"
                className="h-80 w-full object-cover sm:h-[30rem]"
              />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
                  <p className="mt-2 text-sm font-bold text-slate-950">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">What I do</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Product-minded engineering for the web.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              I help teams and businesses launch polished web experiences, improve
              existing products, and build the technical foundations needed to scale.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {featuredServices.map((service) => (
              <div key={service} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 h-2 w-12 rounded-full bg-emerald-500" />
                <h3 className="text-lg font-bold text-slate-950">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-4 py-14 text-white sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-300">Stack</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Tools I use to ship.</h2>
            </div>
            <Link to="/about" className="text-sm font-bold text-blue-300 hover:text-blue-200">
              More about my experience
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {skills.map((skill) => (
              <div key={skill} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-950">
                  <SkillIcon skill={skill} />
                </div>
                <p className="text-sm font-semibold text-slate-100">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:rounded-[2rem] sm:p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Have a product or website in mind?</h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Send the project details and I will help you map the right technical path.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-slate-950 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-blue-600"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
