import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section
        className="relative min-h-[100svh] flex items-center"
        style={{
          backgroundImage: "url(/windhoek-image.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
              <div className="relative container py-24">
          <div className="max-w-3xl text-white space-y-8">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-sm font-medium">
              Home
              <svg className="inline mx-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              Welcome
            </div>
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.95]">
              Explore Namibia’s Capital In Stunning Detail
            </h1>
            <p className="font-accent text-xl sm:text-2xl text-white/90 max-w-2xl">
              Iconic landmarks, immersive 3D models and beautiful 360° tours — all in one place.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/landmarks" className="btn-primary text-lg">
                Start Exploring
              </Link>
              <Link href="/about" className="btn-secondary text-lg border-white text-white hover:bg-white/10">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {[{
              title: "Rich History",
              desc: "From German colonial architecture to independence monuments",
            },{
              title: "Stunning Architecture",
              desc: "Art Nouveau, Neo‑Gothic and modern designs in harmony",
            },{
              title: "Immersive Tours",
              desc: "Interactive 3D models and realistic 360° panoramas",
            }].map((f) => (
              <div key={f.title} className="card p-8">
                <h3 className="font-display text-3xl mb-3">{f.title}</h3>
                <p className="text-muted-700">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED LANDMARKS */}
      <section className="section bg-sand-100">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-5xl">Featured Landmarks</h2>
            <p className="text-lg text-muted-700 max-w-2xl mx-auto mt-4">
              Step inside Windhoek’s most significant sites with interactive experiences
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <Link href="/landmarks/christuskirche" className="group card overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
              <div className="relative aspect-[4/3]"><Image src="/places-images/church.jpg" alt="Christuskirche" fill className="object-cover" /></div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold group-hover:text-accent transition-colors">Christuskirche (3D)</h3>
                <p className="text-muted-700">Iconic Lutheran church with Art Nouveau and Neo‑Gothic elements</p>
              </div>
            </Link>
            <Link href="/landmarks/heroes-acre" className="group card overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
              <div className="relative aspect-[4/3]"><Image src="/places-images/heroes.jpg" alt="Heroes’ Acre" fill className="object-cover" /></div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold group-hover:text-accent transition-colors">Heroes’ Acre (3D)</h3>
                <p className="text-muted-700">National monument honoring Namibia’s fight for independence</p>
              </div>
            </Link>
            <Link href="/landmarks/independence-memorial-museum" className="group card overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
              <div className="relative aspect-[4/3]"><Image src="/places-images/mesium.jpeg" alt="Independence Memorial Museum" fill className="object-cover" /></div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold group-hover:text-accent transition-colors">Independence Memorial Museum (3D)</h3>
                <p className="text-muted-700">National museum commemorating Namibia's independence</p>
              </div>
            </Link>
            <Link href="/landmarks/independence-memorial-museum" className="group card overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
              <div className="relative aspect-[4/3]"><Image src="/places-images/mesium.jpeg" alt="Independence Memorial Museum 360" fill className="object-cover" /></div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold group-hover:text-accent transition-colors">Independence Memorial Museum (360)</h3>
                <p className="text-muted-700">Immersive interior 360° tour</p>
              </div>
            </Link>
          </div>
          <div className="text-center mt-12">
            <Link href="/landmarks" className="btn-primary text-lg">View All Landmarks</Link>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="section bg-gradient-to-br from-accent to-accent-light text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="font-display text-5xl">Start Your Virtual Journey</h2>
            <p className="text-xl text-white/90">Experience Windhoek’s rich heritage from anywhere in the world.</p>
            <Link href="/landmarks" className="btn-secondary bg-white text-accent hover:bg-sand-50 border-white text-lg">
              Explore Landmarks
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
