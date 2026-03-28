import { useListCategories } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Building2, Search } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export function Categories() {
  const { data: categories, isLoading } = useListCategories();
  const [search, setSearch] = useState("");

  const filtered = categories?.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.nameAr.includes(search) || 
    c.nameFr.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-muted/30 pb-24">
      <div className="bg-card border-b border-border/50 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold mb-4">
                <Building2 className="w-4 h-4" /> Business Categories
              </div>
              <h1 className="text-4xl font-display font-bold text-foreground mb-2">Browse by Sector</h1>
              <p className="text-muted-foreground font-arabic">تصفح الدليل حسب قطاع النشاط</p>
            </div>
            
            <div className="w-full md:w-80 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Find a category..." 
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-foreground"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[...Array(18)].map((_, i) => (
              <div key={i} className="h-48 bg-card rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {filtered?.map((category) => (
              <Link key={category.id} href={`/directory?categoryId=${category.id}`}>
                <div className="bg-card border border-border/50 rounded-2xl p-6 flex flex-col items-center text-center hover:border-primary hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300 group cursor-pointer h-full">
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center text-4xl mb-6 shadow-inner group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{category.name}</h3>
                  <p className="text-xs font-arabic text-muted-foreground mb-4">{category.nameAr}</p>
                  
                  <div className="mt-auto w-full pt-4 border-t border-border/50">
                    <span className="text-sm font-semibold text-primary">
                      {category.businessCount} <span className="text-muted-foreground font-normal">listings</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
