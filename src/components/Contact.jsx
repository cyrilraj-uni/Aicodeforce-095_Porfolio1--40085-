import React, { useState } from 'react';
import { Send, AlertCircle, CheckCircle2 } from 'lucide-react';

const CONTACT_EMAIL = "ADD_YOUR_EMAIL_HERE"; // User can replace this with their actual email

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email format is invalid.";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
      return;
    }

    setErrors({});
    
    // Construct mailto link as a working static form handler
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`
    );
    
    // Trigger mailto redirection
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  return (
    <section id="contact" className="section-padding container">
      <div className="section-header">
        <div className="section-title-wrap">
          <span className="section-num">08 / CONTACT</span>
          <h2 className="section-title">LET'S CONNECT</h2>
        </div>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>MODE: CONNECTING</span>
        </div>
      </div>

      <div className="grid-2">
        <div className="contact-info">
          <p className="contact-lead">
            Interested in technology, robotics, IoT or building something useful? Let's connect.
          </p>
          
          <div className="contact-diagnostics panel">
            <span className="lbl">// TRANSMISSION_CHANNELS</span>
            <div className="channels-list">
              <div className="channel-item">
                <span className="ch-name">FORM_MODE:</span>
                <span className="ch-val">MAILTO_REDIRECT</span>
              </div>
              <div className="channel-item">
                <span className="ch-name">DESTINATION:</span>
                <span className="ch-val">{CONTACT_EMAIL}</span>
              </div>
              <div className="channel-item">
                <span className="ch-name">ENCRYPTION:</span>
                <span className="ch-val text-active">SSL_SECURED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-wrap panel">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name" className="form-label">// NAME</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`form-input ${errors.name ? 'error' : ''}`}
                placeholder="Enter your name"
                aria-required="true"
              />
              {errors.name && (
                <div className="form-error-msg">
                  <AlertCircle size={12} />
                  <span>{errors.name}</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">// EMAIL</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email"
                aria-required="true"
              />
              {errors.email && (
                <div className="form-error-msg">
                  <AlertCircle size={12} />
                  <span>{errors.email}</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">// MESSAGE</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={`form-input textarea ${errors.message ? 'error' : ''}`}
                placeholder="Write your message..."
                rows="5"
                aria-required="true"
              ></textarea>
              {errors.message && (
                <div className="form-error-msg">
                  <AlertCircle size={12} />
                  <span>{errors.message}</span>
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-submit">
              <Send size={16} />
              <span>SEND TRANSMISSION</span>
            </button>

            {isSubmitted && (
              <div className="form-success-alert">
                <CheckCircle2 size={16} />
                <span>Redirecting to email client...</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
