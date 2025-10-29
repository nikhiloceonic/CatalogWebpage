import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // In production, send email via backend API
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gradient mb-4">Contact Us</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="card-luxury text-center">
              <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-gray-400 text-sm mb-2">Send us an email anytime</p>
              <a href="mailto:info@boozebooker.com" className="text-gold-500 hover:text-gold-400">
                info@boozebooker.com
              </a>
            </div>

            <div className="card-luxury text-center">
              <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
              <p className="text-gray-400 text-sm mb-2">Mon-Fri 9am-6pm EST</p>
              <a href="tel:+15551234567" className="text-gold-500 hover:text-gold-400">
                +1 (555) 123-4567
              </a>
            </div>

            <div className="card-luxury text-center">
              <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Office</h3>
              <p className="text-gray-400 text-sm">
                123 Luxury Avenue<br />
                Premium District<br />
                New York, NY 10001
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card-luxury">
              <h2 className="text-2xl font-bold text-gold-500 mb-6">Send us a Message</h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-500">
                  Thank you for your message! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="input-luxury w-full"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-luxury w-full"
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-white font-semibold mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="input-luxury w-full"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-white font-semibold mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="input-luxury w-full"
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn-gold w-full">
                  Send Message
                </button>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="card-luxury mt-8">
              <h2 className="text-2xl font-bold text-gold-500 mb-6">Frequently Asked Questions</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-white font-semibold mb-2">What are your shipping times?</h3>
                  <p className="text-gray-400 text-sm">We offer express shipping with delivery within 2-5 business days for most locations.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Do you ship internationally?</h3>
                  <p className="text-gray-400 text-sm">Yes, we ship to select countries. Please check our shipping policy for details.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">What is your return policy?</h3>
                  <p className="text-gray-400 text-sm">Due to the nature of alcoholic beverages, we cannot accept returns unless the product is damaged or defective.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Are all products authentic?</h3>
                  <p className="text-gray-400 text-sm">Yes, we guarantee 100% authentic products from verified suppliers and distilleries.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
