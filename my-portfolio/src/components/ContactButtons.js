export default function ContactButtons({ contact }) {
  return (
    <div id="contact" className="mt-10 flex gap-8">
      <a href={`mailto:${contact.email}`} className="rounded-lg px-6 py-3 bg-cyan-500 text-white font-semibold hover:bg-cyan-700 transition">
        Contact Me
      </a>
      <a href={`tel:${contact.phone}`} className="rounded-lg px-6 py-3 bg-gray-600 text-white font-semibold hover:bg-blue-700 transition">
        Call Now
      </a>
    </div>
  );
}
