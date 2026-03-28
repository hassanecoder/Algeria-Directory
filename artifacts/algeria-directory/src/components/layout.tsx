import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { MapPin, Search, Compass, Building2, Menu, X, Globe } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home", icon: Compass },
    { href: "/directory", label: "Directory", icon: Search },
    { href: "/wilayas", label: "Wilayas", icon: MapPin },
    { href: "/categories", label: "Categories", icon: Building2 },
  ];

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Header */}
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300",
          isScrolled 
            ? "glass py-3" 
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl leading-none tracking-tight text-foreground">Dalil <span className="text-primary">El-Amal</span></h1>
              <p className="font-arabic text-xs text-muted-foreground font-semibold">دليل الأعمال الجزائري</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "font-medium text-sm transition-colors flex items-center gap-2 relative py-2",
                  location === link.href ? "text-primary" : "text-foreground hover:text-primary"
                )}
              >
                <link.icon className="w-4 h-4" />
                {link.label}
                {location === link.href && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all duration-300">
              Add Business
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[70px] left-0 w-full glass border-t border-border/50 z-40 p-4 md:hidden flex flex-col gap-2 shadow-2xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 p-4 rounded-xl transition-colors",
                  location === link.href ? "bg-primary/10 text-primary" : "hover:bg-muted text-foreground"
                )}
              >
                <link.icon className="w-5 h-5" />
                <span className="font-semibold">{link.label}</span>
              </Link>
            ))}
            <div className="p-4 mt-2 border-t border-border/50">
              <button className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-primary to-accent text-white shadow-lg">
                Add Your Business
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 w-full relative pt-[80px]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-secondary pt-16 pb-8 border-t-4 border-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow-lg">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="font-display font-bold text-2xl text-white">Dalil <span className="text-accent">El-Amal</span></h1>
                  <p className="font-arabic text-sm text-secondary-foreground font-semibold">دليل الأعمال الجزائري</p>
                </div>
              </Link>
              <p className="text-secondary/60 leading-relaxed max-w-sm mb-6">
                The most comprehensive business directory for Algeria. Find verified companies, services, and professionals across all 58 wilayas.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary transition-colors flex items-center justify-center cursor-pointer">
                  <span className="sr-only">Facebook</span>
                  <div className="w-5 h-5 bg-white mask-facebook" />
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary transition-colors flex items-center justify-center cursor-pointer">
                  <span className="sr-only">Twitter</span>
                  <div className="w-5 h-5 bg-white mask-twitter" />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-lg text-white mb-6">Explore</h3>
              <ul className="space-y-4">
                <li><Link href="/directory" className="text-secondary/60 hover:text-white transition-colors">Browse Directory</Link></li>
                <li><Link href="/wilayas" className="text-secondary/60 hover:text-white transition-colors">All Wilayas</Link></li>
                <li><Link href="/categories" className="text-secondary/60 hover:text-white transition-colors">Categories</Link></li>
                <li><Link href="#" className="text-secondary/60 hover:text-white transition-colors">Featured Businesses</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-lg text-white mb-6">For Business</h3>
              <ul className="space-y-4">
                <li><Link href="#" className="text-secondary/60 hover:text-white transition-colors">Add your business</Link></li>
                <li><Link href="#" className="text-secondary/60 hover:text-white transition-colors">Claim listing</Link></li>
                <li><Link href="#" className="text-secondary/60 hover:text-white transition-colors">Advertising</Link></li>
                <li><Link href="#" className="text-secondary/60 hover:text-white transition-colors">Contact Support</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary/40">
            <p>© {new Date().getFullYear()} Dalil El-Amal Algeria. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
