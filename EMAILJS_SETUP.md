# EmailJS Setup Instructions

Your contact form is now integrated with EmailJS! Follow these steps to start receiving real emails from your portfolio.

## 🚀 Quick Setup (5 minutes)

### Step 1: Create EmailJS Account
1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/)
2. Sign up for a free account (up to 200 emails/month)
3. Verify your email address

### Step 2: Add Email Service
1. In the dashboard, click **"Email Services"**
2. Click **"Add New Service"**
3. Choose your email provider:
   - **Gmail** (recommended for personal)
   - **Outlook** 
   - **Yahoo**
   - Or any SMTP service
4. Follow the connection steps
5. **Copy the Service ID** (e.g., `service_xyz123`)

### Step 3: Create Email Template
1. Click **"Email Templates"**
2. Click **"Create New Template"**
3. Use this template content:

```
Subject: New Portfolio Contact: {{subject}}

From: {{from_name}} <{{from_email}}>

Subject: {{subject}}

Message:
{{message}}

---
Reply to: {{reply_to}}
```

4. **Copy the Template ID** (e.g., `template_abc456`)

### Step 4: Get Public Key
1. Go to **"Account"** → **"General"**
2. **Copy your Public Key** (e.g., `user_def789`)

### Step 5: Update Configuration
Edit `/src/config/emailjs.js` and replace the placeholder values:

```javascript
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_xyz123',      // Your actual service ID
  TEMPLATE_ID: 'template_abc456',    // Your actual template ID  
  PUBLIC_KEY: 'user_def789'          // Your actual public key
};
```

### Step 6: Update Your Email
In the same file, change the recipient email:

```javascript
to_email: 'your-actual-email@gmail.com', // Your real email
```

## 🎉 That's It!

Once configured, your contact form will:
- ✅ Send real emails to your inbox
- ✅ Include all form data (name, email, subject, message)
- ✅ Allow you to reply directly to the sender
- ✅ Work without any backend server

## 📧 Email Template Variables

The following variables are automatically filled:
- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email
- `{{subject}}` - Message subject
- `{{message}}` - Message content
- `{{reply_to}}` - Sender's email for replies

## 🔧 Troubleshooting

**Form shows "EmailJS not configured"?**
- Check that all three IDs in the config are updated
- Make sure there are no extra spaces

**Emails not arriving?**
- Check your spam folder
- Verify the email service is connected in EmailJS dashboard
- Test the template in EmailJS dashboard first

**Want to customize the email format?**
- Edit the template in EmailJS dashboard
- Add HTML formatting if desired
- Include additional variables

## 💡 Pro Tips

1. **Add auto-reply**: Create a second template to send confirmation emails to users
2. **Analytics**: EmailJS dashboard shows delivery statistics
3. **Custom domain**: Upgrade to use your own domain in emails
4. **Webhook**: Get notified in Slack/Discord when someone contacts you

Your portfolio contact form is now production-ready! 🚀