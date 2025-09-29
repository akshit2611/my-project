import React from 'react';

const Contact = () => (
  <div className="min-h-screen bg-slate-300 text-gray-800 flex flex-col items-center p-8">
    <section className="w-full max-w-4xl mx-auto">
      <h1 className="text-5xl font-bold mb-6 text-purple-700 text-center">Contact Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
  <div className="bg-slate-400 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
          <h2 className="text-xl font-bold text-blue-200 underline mb-2">Get in Touch</h2>
          <form className="w-full">
            <div className="mb-4">
              <label className="block text-cyan-200 mb-2">Name</label>
              <input type="text" className="w-full p-2 rounded bg-gray-200 text-gray-700 border border-gray-300" required />
            </div>
            <div className="mb-4">
              <label className="block text-cyan-200 mb-2">Email</label>
              <input type="email" className="w-full p-2 rounded bg-gray-200 text-gray-700 border border-gray-300" required />
            </div>
            <div className="mb-4">
              <label className="block text-cyan-200 mb-2">Message</label>
              <textarea className="w-full p-2 rounded bg-gray-200 text-gray-700 border border-gray-300" rows={4} required />
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Send</button>
          </form>
        </div>
  <div className="bg-teal-400 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
          <h2 className="text-xl font-bold text-purple-700 mb-2">Our Office</h2>
          <p className="text-red-500 mb-2">IT Tower Phase-8b Mohali, Punjab, India</p>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14009.123456789!2d77.209021!3d28.613939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd1c1c1c1c1c%3A0x1c1c1c1c1c1c1c1c!2sNew+Delhi!5e0!3m2!1sen!2sin!4v1633072800000!5m2!1sen!2sin" width="100%" height="180" style={{ border: 0 }} allowFullScreen="" loading="lazy" title="Office Location" className="rounded mb-7"></iframe>
          <div className="flex gap-4 mt-2">
            <a href="tel:+917082647997" className="text-purple-700 hover:text-blue-600">📞 Call</a>
            <a href="mailto:akshit.26112002@gmail.com" className="text-purple-700 hover:text-blue-600">✉️ Email</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-purple-700 hover:text-blue-600">📸 Instagram</a>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Contact;
