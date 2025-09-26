export default function ContactPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p>Have questions about GPS? Get in touch:</p>
      <form className="space-y-4 max-w-md mt-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded p-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded p-2"
        />
        <textarea
          placeholder="Message"
          className="w-full border rounded p-2 h-32"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </form>
    </section>
  )
}
