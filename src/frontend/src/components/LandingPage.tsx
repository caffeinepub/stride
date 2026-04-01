import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface LandingPageProps {
  onGetStarted: () => void;
  isLoggedIn: boolean;
  onEnterDashboard: () => void;
}

const VIBES = [
  {
    emoji: "🧘",
    label: "Silent Walk",
    color: "#6F8F7A",
    bg: "rgba(111,143,122,0.15)",
  },
  {
    emoji: "💭",
    label: "Vent Walk",
    color: "#D07A4A",
    bg: "rgba(208,122,74,0.15)",
  },
  {
    emoji: "🎯",
    label: "Need Advice",
    color: "#D9B07A",
    bg: "rgba(217,176,122,0.15)",
  },
  {
    emoji: "🐕",
    label: "Dog-Walker Match",
    color: "#2F7F6F",
    bg: "rgba(47,127,111,0.15)",
  },
  {
    emoji: "🗣️",
    label: "Language Exchange",
    color: "#4A9B8A",
    bg: "rgba(74,155,138,0.15)",
  },
  {
    emoji: "♻️",
    label: "Eco-Walk",
    color: "#8B6E4A",
    bg: "rgba(139,110,74,0.15)",
  },
];

const PROFILES = [
  {
    name: "Jamie Chen",
    age: 24,
    bio: "Loves coffee, coding, and long walks through Riverside Park.",
    rating: 4.9,
    badges: ["Verified ID", "Friendly", "Frequent Walker"],
    initials: "JC",
    color: "#2F7F6F",
  },
  {
    name: "Priya Sharma",
    age: 27,
    bio: "Language learner, dog owner, and sunset chaser.",
    rating: 5.0,
    badges: ["Verified ID", "Dog Lover", "Punctual"],
    initials: "PS",
    color: "#D07A4A",
  },
];

export default function LandingPage({
  isLoggedIn,
  onEnterDashboard,
}: LandingPageProps) {
  const { login, isLoggingIn } = useInternetIdentity();

  const handleCTA = async () => {
    if (isLoggedIn) {
      onEnterDashboard();
    } else {
      await login();
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#F3EEDF] border-b border-border/50 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">👟</span>
            <span className="font-serif font-bold text-xl text-[#1F3B2D]">
              Stride
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {["Features", "Safety", "Vibes", "Join"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-foreground/70 hover:text-[#1F3B2D] transition-colors"
                data-ocid={`nav.${item.toLowerCase()}.link`}
              >
                {item}
              </a>
            ))}
          </nav>
          <Button
            onClick={handleCTA}
            disabled={isLoggingIn}
            className="rounded-full bg-[#1F3B2D] hover:bg-[#244232] text-white px-6 text-sm font-medium"
            data-ocid="header.get_started.button"
          >
            {isLoggingIn
              ? "Signing in..."
              : isLoggedIn
                ? "Open App"
                : "Get Started"}
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section
        id="features"
        className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden"
        style={{
          background: `linear-gradient(105deg, #1A2F24 0%, #1F3B2D 40%, rgba(31,59,45,0.85) 65%, rgba(31,59,45,0.5) 100%), url('/assets/generated/stride-hero.dim_1600x900.jpg') center/cover no-repeat`,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-xl"
          >
            <Badge className="mb-6 bg-white/10 text-white border-white/20 hover:bg-white/15 text-xs font-medium tracking-wider uppercase">
              Now in Beta
            </Badge>
            <h1 className="font-serif text-5xl lg:text-7xl text-white font-bold leading-[1.05] mb-6">
              Walk. Talk.
              <br />
              Connect.
              <br />
              <span className="italic text-[#A8D5C8]">Safely.</span>
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-md">
              Find a verified walking buddy near you — matched by mood, vibe,
              and intent. Real connections, real walks, real life.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={handleCTA}
                disabled={isLoggingIn}
                className="bg-[#2F7F6F] hover:bg-[#267060] text-white rounded-full px-8 font-medium"
                data-ocid="hero.find_buddy.button"
              >
                {isLoggingIn ? "Signing in..." : "Find a Walk Buddy"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full border-white/40 text-white bg-white/10 hover:bg-white/20 px-8 font-medium"
                data-ocid="hero.learn_more.button"
              >
                <a href="#vibes">Learn More</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Discovery */}
      <section className="py-20 bg-background" id="join">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1F3B2D] mb-3">
              Discover Nearby Walkers
            </h2>
            <p className="text-muted-foreground text-base max-w-md mx-auto">
              See who's active in your area right now. Set your vibe and get
              matched instantly.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-3xl mx-auto rounded-3xl bg-white shadow-card overflow-hidden border border-border"
          >
            <div className="relative h-80 bg-gradient-to-br from-[#e8f5f0] via-[#d4ede5] to-[#c2e0d8] flex items-center justify-center">
              <svg
                className="absolute inset-0 w-full h-full opacity-10"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>Map grid background</title>
                <defs>
                  <pattern
                    id="grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="#1F3B2D"
                      strokeWidth="0.5"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
              <div className="relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="radar-ring-1 w-64 h-64 rounded-full border-2 border-[#2F7F6F]/40 absolute" />
                  <div className="radar-ring-2 w-48 h-48 rounded-full border-2 border-[#2F7F6F]/50 absolute" />
                  <div className="radar-ring-3 w-32 h-32 rounded-full border-2 border-[#2F7F6F]/60 absolute" />
                </div>
                <div className="w-5 h-5 rounded-full bg-[#1F3B2D] border-2 border-white shadow-md z-10 relative" />
                {[
                  { top: "-60px", left: "40px", label: "A", color: "#2F7F6F" },
                  { top: "30px", left: "-80px", label: "B", color: "#D07A4A" },
                  { top: "-30px", left: "-50px", label: "C", color: "#6F8F7A" },
                  { top: "50px", left: "70px", label: "D", color: "#D9B07A" },
                  { top: "-80px", left: "-20px", label: "E", color: "#4A9B8A" },
                ].map((dot) => (
                  <div
                    key={dot.label}
                    className="absolute w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-sm"
                    style={{
                      top: dot.top,
                      left: dot.left,
                      backgroundColor: dot.color,
                    }}
                  >
                    {dot.label}
                  </div>
                ))}
              </div>
              <div className="absolute top-5 right-5 bg-[#1F3B2D] text-white text-sm px-4 py-2 rounded-full shadow-md font-medium">
                5 people near you 📍
              </div>
              <div className="absolute bottom-4 left-4 bg-white/90 rounded-xl p-3 text-xs shadow-sm space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#2F7F6F]" />
                  Silent Walk
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#D07A4A]" />
                  Vent Walk
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#D9B07A]" />
                  Dog Walker
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Walking Vibes */}
      <section id="vibes" className="py-20 bg-[#F3EEDF]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1F3B2D] mb-3">
              Select Your Walking Vibe
            </h2>
            <p className="text-muted-foreground text-base max-w-md mx-auto">
              Every walk is intentional. Choose your mood and match with the
              right energy.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {VIBES.map((vibe, i) => (
              <motion.div
                key={vibe.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="bg-white rounded-2xl p-5 flex flex-col items-center gap-3 shadow-card border border-border hover:shadow-md transition-shadow cursor-pointer"
                style={{ borderTop: `3px solid ${vibe.color}` }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                  style={{ background: vibe.bg }}
                >
                  {vibe.emoji}
                </div>
                <span className="text-xs font-semibold text-center text-foreground leading-tight">
                  {vibe.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Profiles */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1F3B2D] mb-3">
              Trusted Profiles
            </h2>
            <p className="text-muted-foreground text-base">
              Verified community members with behavioral ratings.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {PROFILES.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-card border border-border flex items-start gap-4"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                  style={{ background: p.color }}
                >
                  {p.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-foreground">
                      {p.name}, {p.age}
                    </h3>
                    <span className="text-sm font-medium text-[#D07A4A]">
                      ⭐ {p.rating}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-xs mb-3 leading-relaxed">
                    {p.bio}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.badges.map((b) => (
                      <Badge
                        key={b}
                        variant="secondary"
                        className="text-xs py-0.5 px-2 bg-[#F3EEDF] text-[#1F3B2D] border-0 font-medium"
                      >
                        {b}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety First */}
      <section id="safety" className="py-20 bg-[#F3EEDF]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1F3B2D] mb-3">
              Your Safety First
            </h2>
            <p className="text-muted-foreground text-base max-w-sm mx-auto">
              Multiple layers of protection designed with your wellbeing in
              mind.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: "🛡️",
                title: "Virtual Chaperone",
                desc: "Periodic check-ins during your walk. Miss one and your emergency contact is automatically notified with your live location.",
              },
              {
                icon: "📍",
                title: "Meeting Hubs",
                desc: "All walks begin at verified, public Meeting Hubs — busy cafes, libraries, transit stops — never at private locations.",
              },
              {
                icon: "🏛️",
                title: "Gated Communities",
                desc: "Lock your matching pool to verified university or company email domains for an extra layer of trust and safety.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#1F3B2D] flex items-center justify-center text-3xl mb-5 shadow-md">
                  {item.icon}
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1F3B2D] mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-[#1F3B2D]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl font-bold text-white mb-4">
              Ready to take your first Stride?
            </h2>
            <p className="text-white/70 mb-8 text-lg">
              Join hundreds of walkers in your city.
            </p>
            <Button
              size="lg"
              onClick={handleCTA}
              disabled={isLoggingIn}
              className="bg-[#2F7F6F] hover:bg-[#267060] text-white rounded-full px-10 text-base font-medium"
              data-ocid="cta.join.button"
            >
              {isLoggingIn
                ? "Signing in..."
                : isLoggedIn
                  ? "Go to Dashboard"
                  : "Join Stride — It's Free"}
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A2F24] text-white/75 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">👟</span>
                <span className="font-serif font-bold text-lg text-white">
                  Stride
                </span>
              </div>
              <p className="text-xs leading-relaxed text-white/50">
                Walk. Talk. Connect. Safely.
              </p>
            </div>
            {[
              {
                title: "Product",
                links: ["Features", "Safety", "Vibes", "Premium"],
              },
              {
                title: "Community",
                links: ["Blog", "Stories", "Press", "Careers"],
              },
              {
                title: "Support",
                links: ["Help Center", "Contact", "Privacy", "Terms"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold text-sm mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#footer"
                        className="text-xs text-white/50 hover:text-white/80 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-xs text-white/40">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              className="text-white/60 hover:text-white/90 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
