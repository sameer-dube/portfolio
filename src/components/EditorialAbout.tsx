import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import portraitImg from "@/assets/portrait.jpeg";

gsap.registerPlugin(ScrollTrigger);

export function EditorialAbout() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const statsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize Lenis for Smooth Scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Split Text Stagger (Simulated by splitting words/chars in React, or animating lines)
      // For simplicity without installing split-type, we animate the opacity/y of the text block 
      // as a whole or rely on CSS for the split. We'll use a mask reveal for the text.
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          ease: "power4.out",
          duration: 1.5,
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            end: "top 50%",
            scrub: 1,
          },
        }
      );

      // 2. Image Clip-Path and Zoom
      // Initially, image container is clipped, image is scaled up.
      gsap.fromTo(
        imageContainerRef.current,
        { clipPath: "inset(20% 20% 20% 20% round 16px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 16px)",
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: imageContainerRef.current,
            start: "top 75%",
            end: "bottom 80%",
            scrub: 1.2,
          },
        }
      );

      gsap.fromTo(
        imageRef.current,
        { scale: 1.4 },
        {
          scale: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: imageContainerRef.current,
            start: "top 75%",
            end: "bottom 80%",
            scrub: 1.2,
          },
        }
      );

      // 3. Stats Layered Parallax
      gsap.fromTo(
        ".stat-card",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "expo.out",
          scrollTrigger: {
            trigger: statsContainerRef.current,
            start: "top 85%",
            end: "top 50%",
            scrub: 1,
          },
        }
      );

    }, containerRef);

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <section 
      ref={containerRef}
      id="about-editorial"
      className="relative min-h-screen w-full bg-[#FBF6F0] text-[#050505] overflow-hidden py-24 md:py-32 font-sans selection:bg-[#C7A45B] selection:text-white"
    >
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage: `linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)`,
          backgroundSize: '4rem 4rem',
          transform: 'perspective(500px) rotateX(60deg) scale(2.5) translateY(-20%)',
          transformOrigin: 'top center',
        }}
      />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        
        {/* Header section with horizontal line */}
        <div className="flex items-center gap-4 border-t border-[#050505]/20 pt-6 mb-16 md:mb-24">
          <div className="w-2 h-2 rounded-full bg-[#050505]" />
          <span className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">The Manager / Developer</span>
        </div>

        {/* Huge Text Section */}
        <div className="max-w-4xl mb-24 md:mb-32">
          <p 
            ref={textRef}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] font-medium tracking-tight text-[#050505]"
            style={{ willChange: "transform, opacity" }}
          >
            Vision. Strategy. Execution. Excellence. These are just some of the qualities that make Sameer, based in India, one of the most promising Project Managers and Developers of his generation.
          </p>
        </div>

        {/* Editorial Layout: Image + Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-24 items-start">
          
          {/* Left: Masked Image Reveal */}
          <div className="flex flex-col gap-8">
            <div 
              ref={imageContainerRef}
              className="relative w-full aspect-[4/5] overflow-hidden bg-gray-200"
              style={{ willChange: "clip-path" }}
            >
              <img 
                ref={imageRef}
                src={portraitImg} 
                alt="Sameer Dube"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ willChange: "transform" }}
              />
            </div>
            <div className="max-w-md">
              <p className="text-base md:text-lg leading-relaxed text-black/80 font-light mb-4">
                As a highly precocious talent, he climbed into the world of tech and never looked back. He has gone full speed from learning the ropes of web development to leading cross-functional teams in shipping high-performance products.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-black/80 font-light">
                Since then, thanks partly to his meticulous planning and technical execution, he has been making his clients' and teams' dreams a reality. And not only them.
              </p>
            </div>
          </div>

          {/* Right: Sleek Parallax Stats Cards */}
          <div 
            ref={statsContainerRef}
            className="flex flex-col gap-6 w-full lg:max-w-md lg:mt-32"
          >
            {/* Stat Card 1 */}
            <div className="stat-card bg-[#F3EFE9] border border-[#050505]/10 rounded-2xl p-8 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-8 px-4 py-1.5 bg-[#e5e1db] rounded-b-lg flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black" />
                <span className="text-[10px] font-bold tracking-widest uppercase">General Infos</span>
              </div>
              <div className="mt-8 border-b border-black/10 pb-6 mb-6">
                <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-black/50 mb-1">Date of Birth</p>
                <p className="text-4xl font-bold tracking-tighter" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>24TH MAY 2005</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-black/50 mb-1">Hometown</p>
                <p className="text-4xl font-bold tracking-tighter" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>SURAT, GUJARAT</p>
              </div>
            </div>

            {/* Stat Card 2 */}
            <div className="stat-card bg-[#F3EFE9] border border-[#050505]/10 rounded-2xl p-8 relative overflow-hidden shadow-sm ml-0 lg:ml-12">
              <div className="absolute top-0 right-8 px-4 py-1.5 bg-[#e5e1db] rounded-b-lg flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black" />
                <span className="text-[10px] font-bold tracking-widest uppercase">Stats</span>
              </div>
              <div className="mt-8 border-b border-black/10 pb-6 mb-6">
                <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-black/50 mb-1">Projects Shipped</p>
                <p className="text-5xl font-bold tracking-tighter" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>15+</p>
              </div>
              <div className="border-b border-black/10 pb-6 mb-6">
                <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-black/50 mb-1">Years Active</p>
                <p className="text-5xl font-bold tracking-tighter" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>4</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-black/50 mb-1">Tech Stack</p>
                <p className="text-5xl font-bold tracking-tighter" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>MERN</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
