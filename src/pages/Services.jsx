import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      title: 'Custom Web Applications',
      description: 'Responsive, production-ready web apps built around your workflow, users, and business goals.',
      deliverables: ['React interfaces', 'Backend APIs', 'Dashboard experiences']
    },
    {
      title: 'Website Development',
      description: 'Fast, polished marketing, portfolio, restaurant, and organization websites that are easy to maintain.',
      deliverables: ['Business websites', 'WordPress builds', 'Landing pages']
    },
    {
      title: 'E-Commerce Solutions',
      description: 'Online stores with clean product browsing, secure checkout flows, and practical admin tools.',
      deliverables: ['Product catalogs', 'Checkout integration', 'Order management']
    },
    {
      title: 'Maintenance & Optimization',
      description: 'Ongoing improvements for speed, reliability, accessibility, and code quality after launch.',
      deliverables: ['Bug fixes', 'Performance tuning', 'Feature updates']
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We define the goals, users, scope, and technical requirements before writing code.'
    },
    {
      step: '02',
      title: 'Build',
      description: 'I design and develop the core experience with regular progress updates and review points.'
    },
    {
      step: '03',
      title: 'Launch',
      description: 'The final product is tested, deployed, and prepared for future improvements.'
    }
  ];

  return (
    <div className="min-h-screen bg-white relative transition-opacity duration-1000 opacity-100">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Services
          </h1>
          <div className="text-xl text-gray-600 font-mono mb-6">
            <span className="text-blue-600">$</span> services --available
          </div>
          <p className="text-lg text-gray-700 max-w-3xl leading-relaxed">
            I help businesses, founders, and organizations turn ideas into clean,
            reliable digital products using modern web technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.deliverables.map((deliverable) => (
                  <span
                    key={deliverable}
                    className="text-xs text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full"
                  >
                    {deliverable}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <section className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-200 mb-20">
          <div className="max-w-3xl mb-10">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How I Work
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Each project is handled with a practical process focused on clarity,
              useful features, and a codebase that can grow after launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {processSteps.map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-6 border border-gray-200">
                <div className="text-sm font-bold text-blue-600 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Need a developer for your next project?
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Share what you want to build, improve, or launch. I can help with
              the technical direction, implementation, and deployment.
            </p>
          </div>
          <div className="flex lg:justify-end">
            <Link
              to="/contact"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 inline-block"
            >
              Start a Project
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
