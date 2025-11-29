// components/Contact.jsx
export default function Contact() {
  return (
    <section id="contact" className="py-12 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-center">Contact Us</h3>
        <p className="text-center text-sm text-gray-600 mt-2">Questions about the project or partnership? Send a message and we'll get back to you.</p>

        <form className="mt-6 grid gap-4">
          <input className="border rounded px-4 py-3" name="name" placeholder="Your name" />
          <input className="border rounded px-4 py-3" name="email" placeholder="Your email" />
          <textarea className="border rounded px-4 py-3" name="message" rows="5" placeholder="Message"></textarea>
          <div className="text-center">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold">Send Message</button>
          </div>
        </form>
      </div>
    </section>
  );
}
