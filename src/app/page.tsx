import Image from "next/image"

export default function HomePage() {
  return (
    <section className="text-center py-12">
      <h1 className="text-4xl font-bold mb-4">📡 Global Positioning System (GPS)</h1>
      <p className="text-lg max-w-2xl mx-auto mb-6">
        GPS is a satellite-based navigation system that helps determine precise
        location and time anywhere on Earth.
      </p>
      <div className="flex justify-center">
        <Image
          src="/khan.jpg"
          alt="GPS Satellite Illustration"
          width={300}
          height={150}
          className="rounded-lg shadow-lg"
        />
      </div>
    </section>
  )
}
