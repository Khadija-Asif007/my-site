export default function Contact() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-3xl font-bold text-blue-400">Get in Touch</h2>
        <p className="mt-4 text-gray-300">
          Have a special moment to capture? Let’s connect and turn your vision into a masterpiece. 
          Reach out for bookings, collaborations, or creative projects.
        </p>
      </div>
      <img src="/contact.jpg" alt="Contact Photographer" className="rounded-2xl shadow-lg" />
    </section>
  );
}
