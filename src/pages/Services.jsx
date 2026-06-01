import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Custom Web Applications',
    description: 'Purpose-built applications for dashboards, workflows, internal tools, and customer-facing products.',
    deliverables: ['React UI', 'API integration', 'Authentication', 'Deployment']
  },
  {
    title: 'Business Websites',
    description: 'Fast, responsive websites for brands, restaurants, organizations, portfolios, and campaign pages.',
    deliverables: ['Responsive design', 'WordPress builds', 'Content structure', 'SEO basics']
  },
  {
    title: 'E-Commerce Development',
    description: 'Online store experiences with product browsing, checkout flows, admin support, and payment integrations.',
    deliverables: ['Product pages', 'Cart flows', 'Checkout setup', 'Admin tools']
  },
  {
    title: 'Optimization & Support',
    description: 'Focused improvements for existing websites and apps that need fixes, speed, polish, or new features.',
    deliverables: ['Bug fixes', 'Performance', 'UI cleanup', 'Feature updates']
  }
];

const processSteps = [
  {
    step: '01',
    title: 'Map the scope',
    description: 'We define the users, goals, must-have features, technical constraints, and launch priorities.'
  },
  {
    step: '02',
    title: 'Design the workflow',
    description: 'I shape the core screens and flows so the product is easy to scan, use, and maintain.'
  },
  {
    step: '03',
    title: 'Build and review',
    description: 'Implementation moves in practical milestones with review points for feedback and adjustment.'
  },
  {
    step: '04',
    title: 'Launch and improve',
    description: 'The work is tested, deployed, and prepared for the next useful iteration.'
  }
];

const Services = () => {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-slate-50 px-4 py-14 sm:px-6 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">Services</p>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
              Development services for practical web products.
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
              I help businesses and teams build websites, applications, e-commerce
              experiences, and reliable product improvements with modern web tools.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700"
              >
                Request a Project
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-100"
              >
                See Examples
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200 sm:rounded-[2rem] sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-600">Best fit</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-950">Projects that need clear execution.</h2>
            <p className="mt-5 leading-7 text-slate-600">
              New website launches, app MVPs, product refreshes, checkout flows,
              admin tools, and ongoing improvements for existing web platforms.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">Capabilities</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">What I can build.</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg">
                <div className="mb-6 h-2 w-14 rounded-full bg-emerald-500" />
                <h3 className="text-2xl font-bold text-slate-950">{service.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.deliverables.map((deliverable) => (
                    <span key={deliverable} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                      {deliverable}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-4 py-14 text-white sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-300">Process</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">A simple path from idea to launch.</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {processSteps.map((item) => (
              <div key={item.step} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-bold text-emerald-300">{item.step}</p>
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:rounded-[2rem] sm:p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Ready to discuss scope?</h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Send a short overview of the project, timeline, and any examples you like.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-slate-950 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-blue-600"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Services;
