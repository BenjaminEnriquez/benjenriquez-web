import SkillIcon from '../components/SkillIcon';
import profileImage from '../assets/me.jpg';

const skills = ['JavaScript', 'React', 'Node.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Git', 'MongoDB'];

const principles = [
  {
    title: 'Clarity first',
    description: 'I start by understanding the goal, users, and constraints so the build solves the right problem.'
  },
  {
    title: 'Maintainable code',
    description: 'I keep components, APIs, and data flows readable so the product can keep improving after launch.'
  },
  {
    title: 'Useful interfaces',
    description: 'I design screens around real workflows, clear content, and responsive behavior across devices.'
  },
  {
    title: 'Steady delivery',
    description: 'I work in practical milestones, communicate tradeoffs, and keep projects moving toward release.'
  }
];

const experience = [
  'Building React frontends with reusable components and clean state management.',
  'Creating Node.js APIs and integrating third-party services.',
  'Developing WordPress and business websites for organizations and local brands.',
  'Improving performance, responsiveness, accessibility, and deployment workflows.'
];

const About = () => {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-slate-50 px-4 py-14 sm:px-6 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">About</p>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
              I build web products with care for both people and code.
            </h1>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
              I am Benj Enriquez, a software engineer focused on modern web
              applications, business websites, and practical digital tools. My work
              blends frontend craft, backend implementation, and product thinking.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200 sm:rounded-[2rem] sm:p-3">
            <img
              src={profileImage}
              alt="Benjamin Enriquez Jr."
              className="h-80 w-full rounded-2xl object-cover sm:h-[32rem] sm:rounded-[1.5rem]"
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-600">Experience</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              The kind of work I handle.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              I work across the parts of a web product that matter most: interface,
              data, deployment, reliability, and maintainability.
            </p>
          </div>

          <div className="space-y-4">
            {experience.map((item, index) => (
              <div key={item} className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-sm font-bold text-white">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">Technology</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Core stack.</h2>
            </div>
            <p className="max-w-xl text-slate-600">
              I choose familiar, proven tools that are productive for development
              and practical for long-term maintenance.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {skills.map((skill) => (
              <div key={skill} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50">
                  <SkillIcon skill={skill} />
                </div>
                <p className="text-sm font-bold text-slate-950">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-600">Approach</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">How I think about projects.</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {principles.map((principle) => (
              <div key={principle.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <h3 className="text-xl font-bold text-slate-950">{principle.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
