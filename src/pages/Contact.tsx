import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedinIn, FaTwitter, FaInstagram } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // EmailJS service, template, and user IDs
    // You'll need to replace these with your actual EmailJS credentials
    const serviceId = 'service_l6a4mwu';
    const templateId = 'template_td8515e';
    const publicKey = 'IYom3-u31LhkBKgi0';

    if (formRef.current) {
      emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
        .then((result) => {
          console.log('Email sent successfully:', result.text);
          setSubmitStatus('success');
          setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
          });
          alert('Thank you for your message! I will get back to you soon.');
        })
        .catch((error) => {
          console.error('Failed to send email:', error.text);
          setSubmitStatus('error');
          alert('Failed to send message. Please try again later.');
        })
        .finally(() => {
          setIsSubmitting(false);
        });
    }
  };

  return (
    <div className="contact section">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>

        <div className="contact-container">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="contact-info-title">Get in Touch</h3>
            <p className="contact-info-description">
              Feel free to reach out to me for any questions, project inquiries, or just to say hello.
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="contact-info-items">
              <div className="contact-info-items-item">
                <div className="contact-info-items-item-icon">
                  <FaEnvelope />
                </div>
                <div className="contact-info-items-item-content">
                  <h3>Email</h3>
                  <p>tanishqrahariya30@gmail.com</p>
                </div>
              </div>

              <div className="contact-info-items-item">
                <div className="contact-info-items-item-icon">
                  <FaPhone />
                </div>
                <div className="contact-info-items-item-content">
                  <h3>Phone</h3>
                  <p>+91 9116624401</p>
                </div>
              </div>

              <div className="contact-info-items-item">
                <div className="contact-info-items-item-icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="contact-info-items-item-content">
                  <h3>Location</h3>
                  <p>36, Janakpuri 2nd imli phatak </p>
                  <p>Jaipur, Rajasthan, India</p>
                </div>
              </div>
            </div>

            <div className="contact-info-social">
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" title="GitHub Profile">
                <FaGithub />
              </a>
              <a href="https://linkedin.com/in/stud-ious" target="_blank" rel="noopener noreferrer" title="LinkedIn Profile">
                <FaLinkedinIn />
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" title="Twitter Profile">
                <FaTwitter />
              </a>
              <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" title="Instagram Profile">
                <FaInstagram />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="contact-form"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="contact-form-title">Send a Message</h3>

            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="contact-form-submit">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>

              {submitStatus === 'success' && (
                <div className="contact-form-status success">
                  <p>Your message has been sent successfully!</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="contact-form-status error">
                  <p>Failed to send message. Please try again later.</p>
                </div>
              )}
            </form>
          </motion.div>
        </div>

        <div className="contact-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227748.3825624477!2d75.65046970649679!3d26.88544791796718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1712953800364!5m2!1sen!2sin"
            allowFullScreen
            title="Location Map"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
