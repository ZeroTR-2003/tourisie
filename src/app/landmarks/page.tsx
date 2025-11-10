import { getAllLandmarks } from "@/lib/cms";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Explore Landmarks",
  description: "Discover Windhoek's most iconic landmarks through immersive virtual experiences",
};

export default function LandmarksPage() {
  const landmarks = getAllLandmarks();


  return (
    <div className="min-h-screen pt-12 pb-16">
      {/* Header */}
      <section className="section bg-gradient-to-br from-sand-50 to-sand-100">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              🏛️ Virtual Tour Collection
            </div>
            <h1 className="font-display text-6xl sm:text-7xl leading-[1.05]">
              Explore Windhoek&apos;s Landmarks
            </h1>
            <p className="text-lg sm:text-xl text-muted-700 max-w-2xl mx-auto">
              Journey through {landmarks.length} magnificent landmarks that define the heart and soul of Namibia&apos;s capital city
            </p>
          </div>
        </div>
      </section>

      {/* Landmarks Grid */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {landmarks.map((landmark) => (
              <Link
                key={landmark.slug}
                href={`/landmarks/${landmark.slug}`}
                className="group card overflow-hidden hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="relative aspect-[4/3]">
                  <Image src={landmark.gallery?.[0] || "/windhoek-image.jpg"} alt={landmark.title} fill className="object-cover" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-brand-900 shadow">
                    {landmark.facts.year || 'Historic'}
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <h2 className="text-2xl font-bold group-hover:text-accent transition-colors">
                    {landmark.title}
                  </h2>
                  <p className="text-muted-700 line-clamp-2">
                    {landmark.shortDescription}
                  </p>
                  <span className="text-accent font-semibold inline-flex items-center gap-2 pt-2">
                    Explore Landmark →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="section bg-sand-100">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold">
              What to <span className="text-accent">Expect</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 text-left">
              <div className="card p-6 space-y-3">
                <h3 className="text-xl font-bold">Interactive 3D Models</h3>
                <p className="text-muted-700">
                  Rotate, zoom, and explore detailed architectural models from every angle
                </p>
              </div>
              <div className="card p-6 space-y-3">
                <h3 className="text-xl font-bold">360° Virtual Tours</h3>
                <p className="text-muted-700">
                  Step inside with immersive panoramic photography that brings you there
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
