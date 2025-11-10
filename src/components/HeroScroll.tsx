"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function HeroScroll() {
  const heroRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const canvas = canvasRef.current!;
    const header = headerRef.current!;
    const heroImg = heroImgRef.current!;

    const context = canvas.getContext("2d")!;

    const setCanvasSize = () => {
      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * pixelRatio;
      canvas.height = window.innerHeight * pixelRatio;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.scale(pixelRatio, pixelRatio);
    };
    setCanvasSize();

    const frameCount = 207;
    const currentFrame = (index: number) => `/frames/frame_${(index + 1).toString().padStart(4, "0")}.jpg`;

    const images: HTMLImageElement[] = [];
    const videoFrames = { frame: 0 };
    let imagesToLoad = frameCount;

    const onLoad = () => {
      imagesToLoad--;
      if (!imagesToLoad) {
        render();
        setupScrollTrigger();
      }
    };

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.onload = onLoad;
      img.onerror = onLoad;
      img.src = currentFrame(i);
      images.push(img);
    }

    const render = () => {
      const canvasWidth = window.innerWidth;
      const canvasHeight = window.innerHeight;

      context.clearRect(0, 0, canvasWidth, canvasHeight);

      const img = images[videoFrames.frame];
      if (img && img.complete && img.naturalWidth > 0) {
        const imageAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = canvasWidth / canvasHeight;

        let drawWidth: number, drawHeight: number, drawX: number, drawY: number;

        if (imageAspect > canvasAspect) {
          drawHeight = canvasHeight;
          drawWidth = drawHeight * imageAspect;
          drawX = (canvasWidth - drawWidth) / 2;
          drawY = 0;
        } else {
          drawWidth = canvasWidth;
          drawHeight = drawWidth / imageAspect;
          drawX = 0;
          drawY = (canvasHeight - drawHeight) / 2;
        }

        context.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      }
    };

    const setupScrollTrigger = () => {
      const menuHeader = document.querySelector(".staggered-menu-header");
      ScrollTrigger.create({
        trigger: heroRef.current!,
        start: "top top",
        end: `+=${window.innerHeight * 7}px`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;

          // sequence control
          const animationProgress = Math.min(progress / 0.9, 1);
          const targetFrame = Math.round(animationProgress * (frameCount - 1));
          videoFrames.frame = targetFrame;
          render();

          // fade out menu header like original nav
          if (menuHeader) {
            if (progress <= 0.1) {
              const navProgress = progress / 0.1;
              const opacity = 1 - navProgress;
              gsap.set(menuHeader, { opacity });
            } else {
              gsap.set(menuHeader, { opacity: 0 });
            }
          }

          // header z animation
          if (progress <= 0.25) {
            const zProgress = progress / 0.25;
            const translateZ = zProgress * -500;

            let opacity = 1;
            if (progress >= 0.2) {
              const fadeProgress = Math.min((progress - 0.2) / (0.25 - 0.2), 1);
              opacity = 1 - fadeProgress;
            }

            gsap.set(header, {
              transform: `translate(-50%, -50%) translateZ(${translateZ}px)`,
              opacity,
            });
          } else {
            gsap.set(header, { opacity: 0 });
          }

          // image reveal
          if (progress < 0.6) {
            gsap.set(heroImg, {
              transform: "translateZ(1000px)",
              opacity: 0,
            });
          } else if (progress >= 0.6 && progress <= 0.9) {
            const imgProgress = (progress - 0.6) / (0.9 - 0.6);
            const translateZ = 1000 - imgProgress * 1000;

            let opacity = 0;
            if (progress <= 0.8) {
              const opacityProgress = (progress - 0.6) / (0.8 - 0.6);
              opacity = opacityProgress;
            } else {
              opacity = 1;
            }

            gsap.set(heroImg, {
              transform: `translateZ(${translateZ}px)`,
              opacity,
            });
          } else {
            gsap.set(heroImg, {
              transform: "translateZ(0px)",
              opacity: 1,
            });
          }
        },
      });
    };

    const onResize = () => {
      setCanvasSize();
      render();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(raf as any);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={heroRef} className="hero relative w-screen h-screen overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />

      <div className="hero-content absolute top-1/4 left-1/2 -translate-x-1/2 transform-gpu">
        <div
          ref={headerRef}
          className="header absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen flex flex-col items-center gap-6 text-center text-brand-900 will-change-transform"
        >
          <h1 className="title">One unified workspace to build, test, and ship AI faster</h1>
          <p className="trusted">Trusted by</p>
          <div className="client-logos">
            <div className="client-logo"><img src="/client-logo-1.png" alt="" /></div>
            <div className="client-logo"><img src="/client-logo-2.png" alt="" /></div>
            <div className="client-logo"><img src="/client-logo-3.png" alt="" /></div>
            <div className="client-logo"><img src="/client-logo-4.png" alt="" /></div>
          </div>
        </div>
      </div>

      <div className="hero-img-container absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] transform-gpu">
        <div ref={heroImgRef} className="hero-img relative w-full h-full will-change-transform">
          <img src="/dashboard.png" alt="Dashboard" />
        </div>
      </div>

      <style jsx>{`
        .hero-content { transform-style: preserve-3d; padding: 0.5rem 0; }
        .header { color: #241910; }
        .title { font-size: 3rem; font-weight: 700; line-height: 1.1; width: 50vw; text-align: center; margin: 0 auto 0.5rem; }
        .trusted { text-transform: uppercase; font-size: 0.8rem; font-weight: 500; opacity: 0.6; }
        .client-logos { width: 30vw; display: flex; gap: 0.5rem; margin: 0.5rem auto 0; }
        .client-logo { flex: 1; }
        .client-logo img { object-fit: contain; width: 100%; height: 100%; }
        .hero-img-container { transform-style: preserve-3d; }
        .hero-img { transform: translateZ(1000px); opacity: 0; }
        @media (max-width: 1000px) {
          .title { font-size: 2rem; width: calc(100% - 4rem); }
          .client-logos { width: calc(100% - 4rem); }
          .hero-img-container { width: calc(100% - 4rem); }
        }
      `}</style>
    </section>
  );
}
