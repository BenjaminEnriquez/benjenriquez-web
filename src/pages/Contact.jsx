import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG, createTemplateParams } from '../config/emailjs';

const contactMethods = [
  {
    label: 'Email',
    value: 'benriquezbusiness@gmail.com',
    href: 'mailto:benriquezbusiness@gmail.com'
  },
  {
    label: 'Phone',
    value: '+63927 774 0619',
    href: 'tel:+639277740619'
  },
  {
    label: 'Location',
    value: 'Cebu City, Philippines'
  }
];

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/benjamin-jr-e-99aaa537b/'
  },
  {
    label: 'GitHub',
    href: 'https://github.com/BenjaminEnriquez'
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    return newErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      if (
        EMAILJS_CONFIG.SERVICE_ID === 'your_service_id' ||
        EMAILJS_CONFIG.TEMPLATE_ID === 'your_template_id' ||
        EMAILJS_CONFIG.PUBLIC_KEY === 'your_public_key'
      ) {
        await new Promise((resolve) => setTimeout(resolve, 1200));
        setErrors({
          submit: 'EmailJS is not configured yet. Please use the email or phone contact details for now.'
        });
        return;
      }

      const templateParams = createTemplateParams(formData);

      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Error sending email:', error);
      setErrors({
        submit: 'There was an error sending your message. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-slate-950 px-4 py-14 text-white sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-300">Contact</p>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Tell me what you want to build.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
            Share the project goals, timeline, and any context you already have.
            I will get back to you with a practical next step.
          </p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:rounded-[2rem] sm:p-8">
              <h2 className="text-2xl font-bold text-slate-950">Contact details</h2>
              <div className="mt-8 space-y-5">
                {contactMethods.map((method) => (
                  <div key={method.label} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{method.label}</p>
                    {method.href ? (
                      <a href={method.href} className="mt-2 block font-semibold text-slate-950 hover:text-blue-600">
                        {method.value}
                      </a>
                    ) : (
                      <p className="mt-2 font-semibold text-slate-950">{method.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:rounded-[2rem] sm:p-8">
              <h2 className="text-2xl font-bold text-slate-950">Connect</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-600"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200 sm:rounded-[2rem] sm:p-6 md:p-8">
            <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Project inquiry</h2>

            {isSubmitted && (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                Thank you for your message. I will get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-700">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`mt-2 w-full rounded-xl border-2 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition-colors focus:border-blue-500 ${
                      errors.name ? 'border-red-400' : 'border-slate-200'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="mt-2 text-sm font-medium text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`mt-2 w-full rounded-xl border-2 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition-colors focus:border-blue-500 ${
                      errors.email ? 'border-red-400' : 'border-slate-200'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && <p className="mt-2 text-sm font-medium text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-bold text-slate-700">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`mt-2 w-full rounded-xl border-2 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition-colors focus:border-blue-500 ${
                    errors.subject ? 'border-red-400' : 'border-slate-200'
                  }`}
                  placeholder="Website redesign, web app, maintenance..."
                />
                {errors.subject && <p className="mt-2 text-sm font-medium text-red-600">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-slate-700">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="7"
                  className={`mt-2 w-full resize-none rounded-xl border-2 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition-colors focus:border-blue-500 ${
                    errors.message ? 'border-red-400' : 'border-slate-200'
                  }`}
                  placeholder="Tell me about your project, goals, timeline, and budget range if available."
                />
                {errors.message && <p className="mt-2 text-sm font-medium text-red-600">{errors.message}</p>}
              </div>

              {errors.submit && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                  {errors.submit}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full rounded-xl px-8 py-4 text-sm font-bold text-white transition-colors ${
                  isSubmitting ? 'cursor-not-allowed bg-slate-400' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
