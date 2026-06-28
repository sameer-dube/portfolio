import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, Layout, Code2, Palette, Camera, Zap, Github, Instagram, Linkedin, Mail, BookOpen, GraduationCap, Award, Library } from "lucide-react";
import portraitImg from "@/assets/portrait.jpeg";
import { LogoLoop } from "@/components/LogoLoop";
import { CircularGallery } from "@/components/CircularGallery";
import { Masonry } from "@/components/Masonry";
import { ScrollStack } from "@/components/ScrollStack";
import { LiquidEther } from "@/components/LiquidEther";
import { StaggeredMenu } from "@/components/StaggeredMenu";
import { BorderGlow } from "@/components/BorderGlow";
import { InfiniteMenu } from "@/components/InfiniteMenu";
import { SplitText } from "@/components/SplitText";
import { ParallaxTicker } from "@/components/ParallaxTicker";
import { PixelTransitionImage } from "@/components/PixelTransitionImage";
import { HeroScrollStory } from "@/components/HeroScrollStory";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sameer Dube - Jr. Project Manager" },
      { name: "description", content: "Independent designer & developer crafting digital products, brand systems and interactive experiences." },
      { property: "og:title", content: "Sameer Dube — Portfolio" },
      { property: "og:description", content: "Designer & developer crafting digital products and interactive experiences." },
    ],
  }),
  component: Index,
});

const brands = [
  { label: "Figma" }, { label: "Linear" }, { label: "Vercel" },
  { label: "Stripe" }, { label: "Notion" }, { label: "Framer" },
  { label: "Arc" }, { label: "Raycast" },
];

const stackItems = [
  {
    title: "Secondary School Certificate  (SSC)",
    subtitle: "2021",
    description: "Completed my secondary school education with a strong focus on core subjects at Sunrays high School.",
    icon: <BookOpen className="h-8 w-8" />,
    color: "linear-gradient(145deg, #276152, #0D3A35)",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Higher Secondary Certificate",
    subtitle: "2023",
    description: "Completed my Higher Secondary education with a strong focus on core subjects at Unity Public School.",
    icon: <GraduationCap className="h-8 w-8" />,
    color: "linear-gradient(145deg, #B1B7AB, #276152)",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Bachelor's Degree",
    subtitle: "2023 — 2026",
    description: "Currently pursuing my Bachelor's degree, building a solid foundation in my field at VNSGU.",
    icon: <Award className="h-8 w-8" />,
    color: "linear-gradient(145deg, #276152, #B1B7AB)",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Continuous Learning",
    subtitle: "Ongoing",
    description: "Always expanding my skill set through bootcamps, workshops, and hands-on projects to stay ahead of the curve.",
    icon: <Library className="h-8 w-8" />,
    color: "linear-gradient(145deg, #0D3A35, #276152)",
    image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80"
  },
];

const projects = [
  { title: "Vehicle Rental", description: "Vehicle rental system with real-time availability tracking, secure payments, and automated booking confirmations.", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800", tag: "Product", height: "tall" as const },
  { title: "E-Commerce Website", description: "Brand identity & packaging system for specialty roaster.", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800", tag: "Brand", height: "medium" as const },
  { title: "AI Agentic Workflow", description: "Reimagining personal finance with calm interfaces.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800", tag: "Fintech", height: "short" as const },
  { title: "AI content Detector", description: "Interactive mapping tool for urban planners.", image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800", tag: "Tooling", height: "medium" as const },
  { title: "AI Tool Dictionary", description: "Music production interface with realtime collaboration.", image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800", tag: "Audio", height: "tall" as const },
  { title: "Trading app CRM", description: "Sustainability dashboard for modern enterprises.", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800", tag: "SaaS", height: "short" as const },
  /*{ title: "XYZ", description: "Patient-first telehealth booking & records.", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800", tag: "Health", height: "medium" as const },
  { title: "Field Notes", description: "Editorial publication for independent writers.", image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800", tag: "Editorial", height: "tall" as const },
  { title: "Pulse Wearables", description: "Companion app & dashboard for fitness wearables.", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800", tag: "Hardware", height: "short" as const },*/
];

const galleryItems = [
  { title: "Sameer Dube", category: "Junior Project Manager", image: portraitImg },
  { title: "Tech Meetup", category: "Keynote Speaking", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80" },
  { title: "Design Sprint", category: "Product Design", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80" },
  { title: "Deep Focus Session", category: "Engineering", image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=80" },
  { title: "Creative Workspace", category: "Life at Studio", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=80" },
  { title: "Architecture & Travel", category: "Inspiration", image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&auto=format&fit=crop&q=80" },
];

const menuItems = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Work", href: "#work" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const infiniteItems = [
  { title: "Vehicle Rental", subtitle: "Product · 2025", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600" },
  { title: "Northwind", subtitle: "Brand · 2025", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600" },
  { title: "Glide Banking", subtitle: "Fintech · 2024", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600" },
  { title: "Atlas Maps", subtitle: "Tooling · 2024", image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600" },
  { title: "Echo Studio", subtitle: "Audio · 2024", image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600" },
  { title: "Verdant", subtitle: "SaaS · 2023", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/40">
        <div className="absolute inset-0 -z-10 bg-background/60 backdrop-blur-xl" />
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-hero text-primary-foreground">S</span>
            Sameer Dube
          </a>
          {/*<div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#work" className="transition-colors hover:text-foreground">Work</a>
            <a href="#process" className="transition-colors hover:text-foreground">Process</a>
            <a href="#gallery" className="transition-colors hover:text-foreground">Gallery</a>
            <a href="#contact" className="transition-colors hover:text-foreground">Contact</a>
          </div>*/}
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all hover:scale-105 hover:shadow-glow sm:inline-flex">
              Let's talk <ArrowUpRight className="h-4 w-4" />
            </a>
            <StaggeredMenu items={menuItems} />
          </div>
        </nav>
      </header>

      {/* Hero 1 (Scroll Portal Zoom) */}
      <div id="top">
        <HeroScrollStory portraitImg={portraitImg} />
      </div>

      {/* Hero 2 (Original Static Hero) */}
      <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32 border-b border-border/40">
        <div className="absolute inset-0 -z-10">
          <LiquidEther />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/10 via-background/60 to-background" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            {/* Left Column: Hero Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {/* <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground backdrop-blur-sm">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                Available for new projects
              </span> */}
              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                Designing calm <br />
                interfaces for{" "}
                <span className="text-gradient">restless products.</span>
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
                I'm Sameer - a Project Manager, Web Developer, and Designer focused on creating seamless digital products that deliver real business value.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:scale-105">
                  View selected work <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="#process" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-medium backdrop-blur-sm transition-all hover:bg-card">
                  How I work
                </a>
              </div>
            </motion.div>

            {/* Right Column: Pixel Transition Photo card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <PixelTransitionImage
                src={portraitImg}
                alt="Portrait of Sameer Dube"
                description="I help businesses and startups turn ideas into modern, user-focused digital products through project management, web development, and design."
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logo loop */}
      <section className="border-y border-border/40 bg-card/30">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <p className="mb-2 text-center text-xs uppercase tracking-widest text-muted-foreground">
            Tools & teams I've shipped with
          </p>
          <LogoLoop items={brands} />
        </div>
      </section>

      {/* Editorial About Section */}
      <section id="about" className="relative overflow-hidden py-32 sm:py-48">
        <div className="mx-auto max-w-[90rem] px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 text-center font-serif text-[15vw] leading-none tracking-tight sm:mb-20 lg:text-[12rem] lowercase text-foreground"
          >
            about me
          </motion.h2>

          <div className="grid gap-16 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 xl:gap-24 items-center">
            {/* Left Column */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed font-light lg:text-left"
            >
              <p>
                Welcome to my digital space, where strategic planning meets technical execution. Dive into a curated selection of work that bridges the gap between ambitious ideas and scalable realities.
              </p>
              <p>
                Explore projects that reflect my dedication to creating seamless user experiences, backed by solid project management methodologies and modern web technologies.
              </p>
              <p>
                From comprehensive brand systems to complex full-stack applications, every project is built with precision, purpose, and a deep understanding of business goals.
              </p>
            </motion.div>

            {/* Center Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-sm lg:w-[350px] xl:w-[450px]"
            >
              <img 
                src={portraitImg} 
                alt="Portrait of Sameer Dube" 
                className="relative z-10 aspect-[3/4] w-full rounded-2xl object-cover shadow-2xl transition-transform duration-700 hover:scale-[1.02]" 
                loading="lazy" 
              />
            </motion.div>

            {/* Right Column */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6 text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed font-light lg:text-right"
            >
              <p>
                Whether I'm mapping out a project timeline or writing clean, maintainable code, my approach is always centered around delivering measurable value and solving real problems for users.
              </p>
              <p>
                Feel free to immerse yourself in my journey of continuous learning and creation. I'm always open to new challenges, collaborative opportunities, and feedback that pushes the boundaries of what's possible.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education - ScrollStack */}
      <section id="education" className="relative mx-auto max-w-7xl px-6 py-20">
        {/* Background glow blobs - scoped overflow-hidden to prevent body scrollbars without breaking sticky cards */}
        <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-accent-pink/5 blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 max-w-2xl"
        >
          <span className="text-xs uppercase tracking-widest text-primary">Education</span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            My academic journey and qualifications.
          </h2>
        </motion.div>
        <ScrollStack items={stackItems} />
      </section>

      {/* Interactive Typographic Scrolling Banner */}
      <ParallaxTicker />

      {/* Masonry */}
      <section id="work" className="mx-auto max-w-7xl px-6 py-32">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-primary">Assosiate Projects</span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Things I've made <span className="text-gradient">recently.</span>
            </h2>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            Full archive <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <Masonry items={projects} />
      </section>

      {/* Circular Gallery */}
      <section id="gallery" className="relative overflow-hidden border-y border-border/40 bg-card/30 py-44">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <span className="text-xs uppercase tracking-widest text-primary">Gallery</span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Orbit through my creative journey & lifestyle.
            </h2>
          </div>
          <CircularGallery items={galleryItems} />
        </div>
      </section>

      {/* Infinite Menu */}
      <section id="index" className="mx-auto max-w-7xl px-6 py-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-primary">Index</span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              An <span className="text-gradient">infinite</span> roll about me.
            </h2>
          </div>
          {/*<p className="max-w-sm text-sm text-muted-foreground">
            Hover any row to preview. The list keeps rolling - projects rotate in and out as the studio ships new things.
          </p>*/}
        </div>
        <div className="h-[500px] sm:h-[600px] w-full">
          <InfiniteMenu items={infiniteItems} />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Camera className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-6 text-5xl font-bold tracking-tight sm:text-7xl">
            Let's build <span className="text-gradient">something.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            I take on a small number of projects each quarter. Tell me what you're working on and I'll get back within 24 hours.
          </p>
          <a
            href="mailto:sameerdubey2005@gmail.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-hero px-8 py-4 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
          ><span>sameerdubey2005@gmail.com</span> <ArrowUpRight className="h-5 w-5" /></a>
          <div className="mt-12 flex justify-center gap-4">
            {[
              { Icon: Github, href: "https://github.com/sameer-dube", label: "GitHub" },
              { Icon: Instagram, href: "https://www.instagram.com/__sam.10___/", label: "Instagram" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/sameer-dube-ba2447390/", label: "LinkedIn" },
              { Icon: Mail, href: "mailto:sameerdubey2005@gmail.com", label: "Email" }
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card transition-all hover:bg-accent hover:scale-105 hover:border-primary/30"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-border/40 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-sm text-muted-foreground">
          <span>© 2026 Sameer Dube</span>
          <span>Made with care in a small studio.</span>
        </div>
      </footer>
    </div>
  );
}
