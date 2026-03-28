import { useState } from "react";
import { useLocation } from "wouter";
import { Search, MapPin, Building2, TrendingUp, ArrowRight, ShieldCheck, Globe, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useGetStats, useGetFeaturedBusinesses, useListCategories, useListWilayas } from "@workspace/api-client-react";
import { BusinessCard } from "@/components/business-card";
import { WilayaCard } from "@/components/wilaya-card";
import { Link } from "wouter";

export function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWilaya, setSelectedWilaya] = useState("");

  const { data: stats } = useGetStats();
  const { data: featuredBusinesses, isLoading: isLoadingFeatured } = useGetFeaturedBusinesses();
  const { data: categories } = useListCategories();
  const { data: wilayas } = useListWilayas();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append("search", searchQuery);
    if (selectedWilaya) params.append("wilayaId", selectedWilaya);
    setLocation(`/directory?${params.toString()}`);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Algeria Architecture" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40 mix-blend-multiply" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-8"
          >
            <ShieldCheck className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">Algeria's #1 Verified Business Directory</span>
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight"
          >
            Discover the Best <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Businesses in Algeria
            </span>
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mb-12 font-arabic"
          >
            ابحث عن الشركات والخدمات والمحترفين في جميع أنحاء 58 ولاية جزائرية
          </motion.p>

          {/* Search Box */}
          <motion.form 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            onSubmit={handleSearch}
            className="w-full max-w-4xl bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2"
          >
            <div className="flex-1 relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="What are you looking for?" 
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-transparent outline-none text-foreground font-medium placeholder:text-muted-foreground/70"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="hidden md:block w-px h-10 bg-border self-center" />
            
            <div className="flex-1 relative flex items-center">
              <MapPin className="absolute left-4 w-5 h-5 text-muted-foreground" />
              <select 
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-transparent outline-none text-foreground font-medium appearance-none cursor-pointer"
                value={selectedWilaya}
                onChange={(e) => setSelectedWilaya(e.target.value)}
              >
                <option value="">All 58 Wilayas</option>
                {wilayas?.map(w => (
                  <option key={w.id} value={w.id}>{w.code} - {w.name}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
              Search <ArrowRight className="w-4 h-4" />
            </button>
          </motion.form>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="relative -mt-12 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl border border-border/50 p-8 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border/50">
          <div className="text-center px-4">
            <h3 className="text-4xl font-display font-bold text-primary mb-1">
              {stats?.totalBusinesses.toLocaleString() || "0"}+
            </h3>
            <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">Verified Businesses</p>
          </div>
          <div className="text-center px-4">
            <h3 className="text-4xl font-display font-bold text-accent mb-1">
              {stats?.totalWilayas || "58"}
            </h3>
            <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">Wilayas Covered</p>
          </div>
          <div className="text-center px-4">
            <h3 className="text-4xl font-display font-bold text-primary mb-1">
              {stats?.totalCategories || "0"}
            </h3>
            <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">Categories</p>
          </div>
          <div className="text-center px-4">
            <h3 className="text-4xl font-display font-bold text-accent mb-1">
              24/7
            </h3>
            <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">Support & Updates</p>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">Browse by Category</h2>
              <p className="text-muted-foreground font-arabic text-lg">تصفح حسب الفئة</p>
            </div>
            <Link href="/categories" className="hidden sm:flex items-center gap-2 text-primary font-bold hover:underline">
              View All Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories?.slice(0, 12).map((category) => (
              <Link key={category.id} href={`/directory?categoryId=${category.id}`}>
                <div className="bg-card border border-border/50 rounded-2xl p-6 flex flex-col items-center text-center hover:border-primary hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300 group cursor-pointer h-full">
                  <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-300">
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{category.name}</h3>
                  <p className="text-xs font-arabic text-muted-foreground mb-3">{category.nameAr}</p>
                  <span className="mt-auto px-3 py-1 bg-muted text-muted-foreground text-xs font-semibold rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    {category.businessCount} listings
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-24 bg-muted border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2 text-accent font-bold">
                <Star className="w-5 h-5 fill-current" />
                <span className="uppercase tracking-wider text-sm">Premium Listings</span>
              </div>
              <h2 className="text-3xl font-display font-bold text-foreground">Featured Businesses</h2>
            </div>
            <Link href="/directory?featured=true" className="hidden sm:flex items-center gap-2 text-primary font-bold hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {isLoadingFeatured ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-96 bg-card rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredBusinesses?.map((business) => (
                <BusinessCard key={business.id} business={business} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Top Wilayas */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">Top Wilayas</h2>
              <p className="text-muted-foreground font-arabic text-lg">الولايات الأكثر نشاطا</p>
            </div>
            <Link href="/wilayas" className="hidden sm:flex items-center gap-2 text-primary font-bold hover:underline">
              Explore Map <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats?.topWilayas.map((tw) => {
              const wilayaFull = wilayas?.find(w => w.id === tw.wilayaId);
              if (!wilayaFull) return null;
              return <WilayaCard key={tw.wilayaId} wilaya={wilayaFull} featured={tw.wilayaId === 16} />;
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent" />
        <div className="absolute inset-0 bg-[url('/images/pattern.png')] mix-blend-overlay opacity-20" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-6">Grow Your Business in Algeria</h2>
          <p className="text-xl text-white/80 mb-10">
            Join thousands of businesses already listed on Dalil El-Amal. Increase your visibility and reach new customers today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-primary rounded-xl font-bold text-lg shadow-xl hover:bg-muted transition-colors">
              Add Your Business - It's Free
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
