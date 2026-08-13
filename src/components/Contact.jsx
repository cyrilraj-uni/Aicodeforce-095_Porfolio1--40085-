import React, { useState } from 'react';
import { Send, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

// INSTRUCTIONS FOR WEB3FORMS:
// To receive contact form emails directly in your inbox:
// 1. Visit https://web3forms.com/ and enter your email to get a free Access Key.
// 2. Paste your Access Key below.
// If the key is left as "YOUR_ACCESS_KEY_HERE", the form will gracefully fall back to opening your local email client with all fields pre-filled.
const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";
const FALLBACK_CONTACT_EMAIL = "pentareddy.cyrilraj@klh.edu.in"; 

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', 'mailto'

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus(null);
      return;
    }

    setErrors({});
    
    // Check if a Web3Forms key has been provided
    if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE") {
      setIsSending(true);
      setSubmitStatus(null);
      
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: formData.name,
            email: formData.email,
            message: formData.message,
            subject: `Portfolio Contact from ${formData.name}`,
            from_name: "Cyril Raj Portfolio"
          })
        });
        
        const result = await response.json();
        if (result.success) {
          setSubmitStatus('success');
          setFormData({ name: '', email: '', message: '' });
        } else {
          setSubmitStatus('error');
        }
      } catch (error) {
        setSubmitStatus('error');
      } finally {
        setIsSending(false);
      }
    } else {
      // Fallback: Construct mailto link to open client email
      const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}`
      );
      
      window.location.href = `mailto:${FALLBACK_CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      
      setSubmitStatus('mailto');
      setFormData({ name: '', email: '', message: '' });
    }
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
                <span className="ch-name">TRANSMITTER:</span>
                <span className="ch-val font-mono">
                  {WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE" ? "WEB3FORMS_API" : "MAILTO_CLIENT_REDIRECT"}
                </span>
              </div>
              <div className="channel-item">
                <span className="ch-name">FALLBACK_EMAIL:</span>
                <span className="ch-val">{FALLBACK_CONTACT_EMAIL}</span>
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
                disabled={isSending}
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
                disabled={isSending}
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
                disabled={isSending}
              ></textarea>
              {errors.message && (
                <div className="form-error-msg">
                  <AlertCircle size={12} />
                  <span>{errors.message}</span>
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-submit" disabled={isSending}>
              {isSending ? (
                <>
                  <Loader2 size={16} className="spin-slow" />
                  <span>TRANSMITTING...</span>
                </>
              ) : (
                <>
                  <Send size={16} />
                  <span>SEND TRANSMISSION</span>
                </>
              )}
            </button>

            {submitStatus === 'success' && (
              <div className="form-success-alert">
                <CheckCircle2 size={16} />
                <span>Message transmitted successfully! I will get back to you soon.</span>
              </div>
            )}

            {submitStatus === 'mailto' && (
              <div className="form-success-alert">
                <CheckCircle2 size={16} />
                <span>Redirecting to your email client to send message...</span>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="form-error-alert">
                <AlertCircle size={16} />
                <span>Transmission failed. Opening fallback email client...</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
