// EmailJS Configuration
// You'll need to replace these with your actual EmailJS credentials

export const EMAILJS_CONFIG = {
  // Get these from https://dashboard.emailjs.com/
  SERVICE_ID: 'your_service_id',      // e.g., 'service_xyz123'
  TEMPLATE_ID: 'your_template_id',    // e.g., 'template_abc456'
  PUBLIC_KEY: 'your_public_key'       // e.g., 'user_def789'
};

// Template variables that will be sent to EmailJS
export const createTemplateParams = (formData) => ({
  from_name: formData.name,
  from_email: formData.email,
  subject: formData.subject,
  message: formData.message,
  to_email: 'benjaminenriquezjr@email.com', // Your email where you want to receive messages
  reply_to: formData.email
});