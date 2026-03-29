import {
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
];

const INFO_CARDS = [
  {
    id: "voltage",
    title: "Voltage Level",
    value: "132 Kilovolt (Kv)",
    iconName: "zap" as const,
  },
  {
    id: "utility",
    title: "Utility",
    value: "Power Transmission",
    iconName: "building" as const,
  },
  {
    id: "authority",
    title: "Authority",
    value: "RVPNL — Govt. of Rajasthan",
    iconName: "shield" as const,
  },
];

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 10);
    const sections = ["home", "about", "contact"];
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && window.scrollY >= el.offsetTop - 120) {
        setActiveSection(sections[i]);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      {/* Header */}
      <header
        className="bg-white border-b border-border sticky top-0 z-50"
        style={{
          boxShadow: scrolled ? "0 2px 12px rgba(11,42,74,0.12)" : undefined,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3 gap-4">
            {/* Left: Branding */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-navy flex items-center justify-center">
                <Zap className="text-white" size={22} />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-navy text-sm uppercase tracking-widest leading-tight">
                  RVPNL
                </div>
                <div className="text-xs text-muted-foreground leading-tight hidden sm:block">
                  Rajasthan Rajya Vidyut Prasaran Nigam Limited
                </div>
                <div className="text-xs text-muted-foreground leading-tight hidden sm:block">
                  Government of Rajasthan
                </div>
              </div>
            </div>

            {/* Right: Station title */}
            <div className="text-right flex-shrink-0">
              <div className="font-bold text-navy text-lg sm:text-xl md:text-2xl leading-tight tracking-tight">
                132Kv GSS SANJOO
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground leading-tight">
                (Grid Sub-Station)
              </div>
            </div>
          </div>
        </div>

        {/* Nav bar */}
        <nav className="bg-navy">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-11">
              {/* Desktop nav */}
              <div className="hidden md:flex items-center gap-1">
                {NAV_LINKS.map((link) => (
                  <button
                    type="button"
                    key={link.href}
                    data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}.link`}
                    onClick={() => scrollTo(link.href)}
                    className={`px-5 py-2 text-sm font-medium transition-colors ${
                      activeSection === link.href.replace("#", "")
                        ? "text-white bg-accent-blue"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              {/* Mobile hamburger */}
              <button
                type="button"
                data-ocid="nav.mobile_menu.toggle"
                className="md:hidden text-white p-2 -mr-2"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle navigation"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

              <div className="hidden md:block text-white/50 text-xs">
                A unit of RVPNL
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden overflow-hidden bg-navy border-t border-white/10"
                data-ocid="nav.mobile_menu.panel"
              >
                {NAV_LINKS.map((link) => (
                  <button
                    type="button"
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="block w-full text-left px-6 py-3 text-sm text-white/90 hover:bg-white/10 border-b border-white/5 last:border-0"
                  >
                    {link.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="relative overflow-hidden">
          <div
            className="relative h-[380px] sm:h-[440px] md:h-[500px] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/assets/generated/hero-substation.dim_1200x500.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/60 to-transparent" />
            <div className="relative h-full flex flex-col justify-end pb-10 px-6 sm:px-10 max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <div className="inline-flex items-center gap-2 bg-accent-blue/90 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded mb-3">
                  <Zap size={12} />
                  RVPNL — Government of Rajasthan
                </div>
                <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold leading-tight drop-shadow-lg">
                  132Kv Grid Sub-Station, Sanjoo
                </h1>
                <p className="text-white/85 text-sm sm:text-base mt-2 max-w-lg">
                  Rajasthan Rajya Vidyut Prasaran Nigam Limited
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10"
            >
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-widest text-navy">
                About the Station
              </h2>
              <div className="mt-2 mx-auto w-16 h-1 bg-accent-blue rounded" />
            </motion.div>

            <div className="grid md:grid-cols-2 gap-10 items-start">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <p className="text-foreground text-sm sm:text-base leading-relaxed mb-4">
                  132Kv GSS Sanjoo is a Grid Sub-Station operating at 132Kv
                  voltage level under Rajasthan Rajya Vidyut Prasaran Nigam
                  Limited (RVPNL), a Government of Rajasthan undertaking. The
                  station plays a vital role in the reliable transmission and
                  distribution of electrical power to the region.
                </p>
                <p className="text-foreground text-sm sm:text-base leading-relaxed">
                  RVPNL is entrusted with the responsibility of transmission of
                  electrical energy in the State of Rajasthan. The company
                  operates and maintains Extra High Voltage (EHV) transmission
                  lines and Grid Sub-Stations across the state to ensure
                  uninterrupted power supply.
                </p>
              </motion.div>

              {/* Info Cards */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="grid gap-4"
              >
                {INFO_CARDS.map((card, idx) => (
                  <div
                    key={card.id}
                    data-ocid={`about.info.card.${idx + 1}`}
                    className="flex items-center gap-4 bg-white rounded-lg p-4 shadow-card border border-border"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-background flex items-center justify-center">
                      {card.iconName === "zap" && (
                        <Zap className="text-accent-blue" size={22} />
                      )}
                      {card.iconName === "building" && (
                        <Building2 className="text-accent-blue" size={22} />
                      )}
                      {card.iconName === "shield" && (
                        <ShieldCheck className="text-accent-blue" size={22} />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {card.title}
                      </div>
                      <div className="text-sm font-bold text-navy mt-0.5">
                        {card.value}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-14 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10"
            >
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-widest text-navy">
                Contact Us
              </h2>
              <div className="mt-2 mx-auto w-16 h-1 bg-accent-blue rounded" />
            </motion.div>

            <div className="grid md:grid-cols-2 gap-10 items-start">
              {/* Contact Details */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-6"
              >
                <div
                  data-ocid="contact.address.card"
                  className="flex gap-4 items-start bg-background rounded-lg p-5 border border-border"
                >
                  <MapPin
                    className="text-accent-blue flex-shrink-0 mt-0.5"
                    size={20}
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                      Address
                    </div>
                    <div className="text-sm text-foreground leading-relaxed">
                      2589+FC, Sanju, Rajasthan
                      <br />
                      <span className="text-xs text-muted-foreground">
                        Plus Code: 2589+FC Sanju, Rajasthan
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  data-ocid="contact.phone.card"
                  className="flex gap-4 items-center bg-background rounded-lg p-5 border border-border"
                >
                  <Phone className="text-accent-blue flex-shrink-0" size={20} />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                      Phone
                    </div>
                    <a
                      href="tel:01587243333"
                      className="text-sm font-semibold text-navy hover:text-accent-blue transition-colors"
                    >
                      01587-243333
                    </a>
                  </div>
                </div>

                <div
                  data-ocid="contact.email.card"
                  className="flex gap-4 items-center bg-background rounded-lg p-5 border border-border"
                >
                  <Mail className="text-accent-blue flex-shrink-0" size={20} />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                      Email
                    </div>
                    <a
                      href="mailto:aen.132.sanjoo@rvpn.co.in"
                      className="text-sm font-semibold text-navy hover:text-accent-blue transition-colors break-all"
                    >
                      aen.132.sanjoo@rvpn.co.in
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="rounded-lg overflow-hidden border border-border shadow-card"
              >
                <iframe
                  title="132Kv GSS Sanjoo Location"
                  src="https://maps.google.com/maps?q=2589%2BFC+Sanju%2C+Rajasthan&output=embed&z=15"
                  width="100%"
                  height="340"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=2589%2BFC+Sanju%2C+Rajasthan"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.map.link"
                  className="flex items-center gap-2 justify-center py-2.5 bg-background text-xs text-accent-blue font-semibold hover:bg-border transition-colors"
                >
                  <ExternalLink size={12} />
                  View on Google Maps
                </a>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
            {/* Col 1: Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-full bg-accent-blue flex items-center justify-center">
                  <Zap size={16} className="text-white" />
                </div>
                <span className="font-bold text-base uppercase tracking-widest">
                  RVPNL
                </span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Rajasthan Rajya Vidyut Prasaran Nigam Limited
                <br />A Government of Rajasthan Undertaking
              </p>
              <p className="text-white/50 text-xs mt-3">132Kv GSS Sanjoo</p>
            </div>

            {/* Col 2: Quick Links */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-white/60">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.href)}
                      data-ocid={`footer.${link.label.toLowerCase().replace(" ", "_")}.link`}
                      className="text-sm text-white/75 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Contact */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-white/60">
                Contact Details
              </h3>
              <ul className="space-y-3 text-sm text-white/75">
                <li className="flex items-start gap-2">
                  <MapPin
                    size={14}
                    className="flex-shrink-0 mt-0.5 text-white/50"
                  />
                  <span>2589+FC, Sanju, Rajasthan</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={14} className="flex-shrink-0 text-white/50" />
                  <a
                    href="tel:01587243333"
                    className="hover:text-white transition-colors"
                  >
                    01587-243333
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={14} className="flex-shrink-0 text-white/50" />
                  <a
                    href="mailto:aen.132.sanjoo@rvpn.co.in"
                    className="hover:text-white transition-colors break-all"
                  >
                    aen.132.sanjoo@rvpn.co.in
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
            <span>
              © {new Date().getFullYear()} Rajasthan Rajya Vidyut Prasaran Nigam
              Limited. All rights reserved.
            </span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition-colors"
            >
              Built with ♥ using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
