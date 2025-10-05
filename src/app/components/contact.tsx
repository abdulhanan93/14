const ContactSection = () => {
  return (
    <div className="min-h-screen bg-gray-200 px-8 py-16 text-center" id="contact">
      <h2 className="text-4xl font-semibold mb-6">Contact Us</h2>
      <form className="max-w-xl mx-auto space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-2 border rounded" />
        <input type="email" placeholder="Your Email" className="w-full p-2 border rounded" />
        <textarea placeholder="Your Message" className="w-full p-2 border rounded h-32" />
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Send</button>
      </form>
    </div>
  )
}
export default ContactSection
