import shophubImage from '../assets/shophub-ecommerce.png';
import weatherImage from '../assets/weather.png';
import portfolioImage from '../assets/benj.png';
import casaverdeImage from '../assets/casaverde.png';
import starlandImage from '../assets/starland.png';
import accountingImage from '../assets/accounting.png';
import igcImage from '../assets/igc.png';

const projects = [
  {
    id: 6,
    title: "Accounting Management System",
    description: "A web-based accounting system designed to manage financial records, track income and expenses, monitor transactions, and provide organized reports through a clean admin dashboard.",
    technologies: ["React", "Node.js", "MongoDB"],
    image: accountingImage,
    gradient: "from-emerald-500 to-teal-600",
    liveLink: "https://accounting.benjenriquez.com/"
  },
  {
    id: 1,
    title: 'ShopHub E-Commerce Platform',
    description: 'A full-stack commerce experience with product browsing, secure checkout, authentication, and admin-oriented workflows.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: shophubImage,
    liveLink: 'https://ecommerce.benjenriquez.com',
    sourceLink: 'https://github.com/BenjaminEnriquez/ShopHub',
    type: 'Full-stack app'
  },
  {
    id: 2,
    title: 'Weather Dashboard',
    description: 'A responsive weather interface with location-based forecasts and API-powered data views.',
    technologies: ['React', 'API Integration', 'Chart.js'],
    image: weatherImage,
    liveLink: 'https://weather.benjenriquez.com/',
    type: 'Frontend app'
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'A responsive personal website built to present projects, skills, and contact paths clearly.',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    image: portfolioImage,
    liveLink: 'https://benjenriquez.com/',
    type: 'Personal site'
  },
  {
    id: 4,
    title: 'Casaverde Restaurant Website',
    description: 'A customer-friendly restaurant website for menu discovery, brand presence, and store information.',
    technologies: ['WordPress', 'MySQL', 'Docker'],
    image: casaverdeImage,
    liveLink: 'https://casaverde.benjenriquez.com/',
    type: 'Business website'
  },
  {
    id: 5,
    title: 'Starland Foundation Website',
    description: 'A non-profit organization website highlighting advocacy, programs, mission, and community initiatives.',
    technologies: ['WordPress', 'MySQL', 'Docker'],
    image: starlandImage,
    liveLink: 'https://starlandfoundation.ph/',
    type: 'Organization website'
  },
  {
    id: 7,
    title: "IGC Educational Center Website",
    description: "A professional WordPress website for IGC Educational Center, built to showcase its healthcare training programs including BLS, First Aid, CPR AED, and CNA in-service classes through a responsive and user-friendly design.",
    technologies: ["WordPress", "MySQL", "Docker"],
    image: igcImage,
    gradient: "from-blue-500 to-indigo-600",
    liveLink: "https://igceducationalcenter.net/"
  }
];

const Portfolio = () => {
  const featuredProject = projects[0];
  const remainingProjects = projects.slice(1);

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-slate-950 px-4 py-14 text-white sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-300">Portfolio</p>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Selected projects across apps, websites, and product interfaces.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
            A sample of recent work covering React applications, WordPress builds,
            e-commerce, API integrations, and responsive web experiences.
          </p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">Featured</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{featuredProject.title}</h2>
            </div>
            <a
              href={featuredProject.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700"
            >
              View Project
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200 sm:rounded-[2rem]">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
              <img
                src={featuredProject.image}
                alt={featuredProject.title}
                className="h-80 w-full object-cover lg:h-full"
              />
              <div className="p-8 md:p-10">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                  {featuredProject.type}
                </span>
                <p className="mt-6 text-lg leading-8 text-slate-700">{featuredProject.description}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {featuredProject.technologies.map((tech) => (
                    <span key={tech} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">More work</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Project library.</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {remainingProjects.map((project) => (
              <article key={project.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-64 w-full object-cover"
                />
                <div className="p-6">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">{project.type}</span>
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-blue-600 hover:text-blue-700"
                    >
                      Visit
                    </a>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-950">{project.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Portfolio;
