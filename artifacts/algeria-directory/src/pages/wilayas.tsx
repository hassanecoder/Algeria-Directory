import { useListWilayas } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Search, Map } from "lucide-react";
import { useState } from "react";
import { WilayaCard } from "@/components/wilaya-card";

export function Wilayas() {
  const { data: wilayas, isLoading } = useListWilayas();
  const [search, setSearch] = useState("");

  const filtered = wilayas?.filter(w => 
    w.name.toLowerCase().includes(search.toLowerCase()) || 
    w.nameAr.includes(search) || 
    w.code.toString().includes(search)
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-muted/30 pb-24">
      {/* Header */}
      <div className="bg-primary pt-20 pb-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-10 mix-blend-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md mb-6 shadow-xl">
            <Map className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Algerian Wilayas</h1>
          <p className="text-lg md:text-xl text-white/80 font-arabic mb-8 max-w-2xl mx-auto">
            اكتشف الأعمال والخدمات عبر جميع الولايات الـ 58
          </p>

          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search wilaya by name or code (e.g. 16, Oran)..." 
              className="w-full pl-12 pr-4 py-4 rounded-xl border-0 bg-white shadow-2xl text-foreground font-medium focus:ring-4 focus:ring-white/20 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="h-24 bg-card rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : filtered?.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-2xl shadow-lg border border-border">
            <p className="text-xl font-bold text-foreground">No wilayas found matching "{search}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered?.map((wilaya) => (
              <WilayaCard key={wilaya.id} wilaya={wilaya} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
