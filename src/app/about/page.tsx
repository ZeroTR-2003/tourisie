import Link from "next/link";

export const metadata = {
  title: "About",
  description: "Learn about Windhoek Virtual Tour and how we're preserving Namibian heritage through technology",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-16">
      {/* Hero */}
      <section className="section bg-gradient-to-br from-sand-50 to-sand-100">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              ℹ️ About Us
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
              Preserving Heritage Through <span className="text-accent">Technology</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-700 max-w-2xl mx-auto">
              Bringing Windhoek&apos;s architectural treasures and cultural landmarks to the world through immersive digital experiences
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold">
                  Our <span className="text-accent">Mission</span>
                </h2>
                <p className="text-lg text-muted-700 leading-relaxed">
                  Windhoek Virtual Tour is dedicated to making Namibia&apos;s capital city accessible to everyone, anywhere in the world. Through cutting-edge 3D visualization and 360° photography, we preserve and share the rich cultural heritage of Windhoek&apos;s most iconic landmarks.
                </p>
                <p className="text-lg text-muted-700 leading-relaxed">
                  Our platform serves as both an educational resource and a virtual gateway for tourists, students, researchers, and anyone curious about Namibian history and architecture.
                </p>
              </div>
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-brand-700/30 flex items-center justify-center">
                  <div className="text-center space-y-4 text-white">
                    <div className="w-24 h-24 mx-auto rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div className="text-5xl font-bold">3</div>
                    <div className="text-xl font-medium">Historic Landmarks</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-sand-100">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                What Makes Us <span className="text-accent">Different</span>
              </h2>
              <p className="text-lg text-muted-700 max-w-2xl mx-auto">
                We combine advanced technology with cultural preservation to create unique virtual experiences
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="card p-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="w-7 h-7 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">Cutting-Edge Technology</h3>
                <p className="text-muted-700">
                  Built with modern web technologies including React, Three.js, and WebGL for smooth, responsive 3D experiences across all devices.
                </p>
              </div>

              <div className="card p-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="w-7 h-7 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">Immersive 360° Tours</h3>
                <p className="text-muted-700">
                  Step inside landmarks with high-resolution 360° photography, providing an authentic sense of presence and scale.
                </p>
              </div>

              <div className="card p-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="w-7 h-7 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">Educational Content</h3>
                <p className="text-muted-700">
                  Comprehensive historical information, architectural details, and cultural context for each landmark.
                </p>
              </div>

              <div className="card p-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="w-7 h-7 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">Accessible Worldwide</h3>
                <p className="text-muted-700">
                  Free access from anywhere in the world, making Namibian heritage available to global audiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Info */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">
                About the <span className="text-accent">Project</span>
              </h2>
              <p className="text-lg text-muted-700">
                Developed as a research initiative to explore the intersection of technology, tourism, and cultural preservation
              </p>
            </div>

            <div className="card p-8 space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Technology Stack</h3>
                <div className="flex flex-wrap gap-3">
                  {['Next.js', 'React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'GSAP', 'WebGL'].map((tech) => (
                    <span key={tech} className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Key Features</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-muted-700">Fully responsive design optimized for desktop, tablet, and mobile devices</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-muted-700">Interactive 3D models with smooth controls and realistic lighting</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-muted-700">Embedded 360° panoramic tours for immersive exploration</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-muted-700">Smooth page transitions and scroll animations for engaging user experience</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gradient-to-br from-accent to-accent-light text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-bold">
              Ready to Explore?
            </h2>
            <p className="text-xl text-white/90">
              Start your virtual journey through Windhoek&apos;s most significant landmarks
            </p>
            <Link href="/landmarks" className="btn-secondary bg-white text-accent hover:bg-sand-50 border-white text-lg">
              Explore All Landmarks
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
