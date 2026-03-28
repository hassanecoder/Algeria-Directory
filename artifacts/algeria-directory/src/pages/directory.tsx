import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Filter, Search, MapPin, Building2, SlidersHorizontal, LayoutGrid, List } from "lucide-react";
import { motion } from "framer-motion";
import { useListBusinesses, useListCategories, useListWilayas } from "@workspace/api-client-react";
import { BusinessCard } from "@/components/business-card";
import { cn } from "@/lib/utils";

export function Directory() {
  // Parse initial state from URL params
  const searchParams = new URLSearchParams(window.location.search);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [wilayaId, setWilayaId] = useState<number | undefined>(
    searchParams.get("wilayaId") ? Number(searchParams.get("wilayaId")) : undefined
  );
  const [categoryId, setCategoryId] = useState<number | undefined>(
    searchParams.get("categoryId") ? Number(searchParams.get("categoryId")) : undefined
  );
  const [featured, setFeatured] = useState<boolean | undefined>(
    searchParams.get("featured") === "true" ? true : undefined
  );
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { data: categories } = useListCategories();
  const { data: wilayas } = useListWilayas();
  
  const { data: listResponse, isLoading, isError } = useListBusinesses({
    search: search || undefined,
    wilayaId,
    categoryId,
    featured,
    page,
    limit: 12
  });

  // Keep URL in sync
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (wilayaId) params.append("wilayaId", wilayaId.toString());
    if (categoryId) params.append("categoryId", categoryId.toString());
    if (featured) params.append("featured", "true");
    
    const newUrl = `/directory${params.toString() ? `?${params.toString()}` : ''}`;
    window.history.replaceState({}, '', newUrl);
  }, [search, wilayaId, categoryId, featured]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-muted/30 pb-24">
      {/* Page Header */}
      <div className="bg-card border-b border-border/50 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-display font-bold text-foreground mb-6">Business Directory</h1>
          
          {/* Main Search Bar */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search by name, keyword..." 
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-foreground"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              />
            </div>
            <div className="w-full md:w-64 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <select 
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-foreground appearance-none"
                value={wilayaId || ""}
                onChange={(e) => { setWilayaId(e.target.value ? Number(e.target.value) : undefined); setPage(1); }}
              >
                <option value="">All Wilayas</option>
                {wilayas?.map(w => (
                  <option key={w.id} value={w.id}>{w.code} - {w.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-72 shrink-0 space-y-6">
          <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-sm sticky top-24">
            <div className="flex items-center gap-2 font-bold text-foreground mb-6 pb-4 border-b border-border/50">
              <SlidersHorizontal className="w-5 h-5" /> Filters
            </div>

            {/* Featured Toggle */}
            <label className="flex items-center justify-between p-3 bg-muted rounded-xl cursor-pointer mb-6 border border-transparent hover:border-primary/30 transition-colors">
              <span className="font-semibold text-sm">Verified & Featured</span>
              <div className="relative">
                <input 
                  type="checkbox" 
                  className="sr-only" 
                  checked={!!featured}
                  onChange={(e) => { setFeatured(e.target.checked ? true : undefined); setPage(1); }}
                />
                <div className={cn(
                  "w-10 h-6 rounded-full transition-colors",
                  featured ? "bg-primary" : "bg-border"
                )}>
                  <div className={cn(
                    "w-4 h-4 rounded-full bg-white absolute top-1 transition-transform shadow-sm",
                    featured ? "translate-x-5" : "translate-x-1"
                  )} />
                </div>
              </div>
            </label>

            {/* Categories */}
            <div className="mb-6">
              <h3 className="font-semibold text-sm text-foreground mb-4 uppercase tracking-wider">Categories</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                <button 
                  onClick={() => { setCategoryId(undefined); setPage(1); }}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex justify-between items-center",
                    !categoryId ? "bg-primary/10 text-primary font-bold" : "hover:bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span>All Categories</span>
                </button>
                {categories?.map(c => (
                  <button 
                    key={c.id}
                    onClick={() => { setCategoryId(c.id); setPage(1); }}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex justify-between items-center",
                      categoryId === c.id ? "bg-primary/10 text-primary font-bold" : "hover:bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span className="truncate mr-2">{c.icon} {c.name}</span>
                    <span className="text-xs bg-background px-2 py-0.5 rounded-full border border-border/50">{c.businessCount}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <button 
              onClick={() => {
                setSearch("");
                setWilayaId(undefined);
                setCategoryId(undefined);
                setFeatured(undefined);
                setPage(1);
              }}
              className="w-full py-2 text-sm text-muted-foreground hover:text-primary font-medium transition-colors"
            >
              Reset all filters
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Results Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-foreground">
              {isLoading ? "Searching..." : `${listResponse?.total || 0} Results found`}
            </h2>
            <div className="flex bg-card border border-border/50 rounded-lg p-1">
              <button 
                onClick={() => setViewMode("grid")}
                className={cn("p-2 rounded-md transition-colors", viewMode === "grid" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setViewMode("list")}
                className={cn("p-2 rounded-md transition-colors", viewMode === "list" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Results Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => <div key={i} className="h-96 bg-card rounded-2xl animate-pulse" />)}
            </div>
          ) : isError ? (
            <div className="text-center py-20 bg-card rounded-2xl border border-destructive/20 text-destructive">
              <p>Failed to load businesses. Please try again.</p>
            </div>
          ) : listResponse?.businesses.length === 0 ? (
            <div className="text-center py-32 bg-card rounded-2xl border border-border/50 flex flex-col items-center">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">No businesses found</h3>
              <p className="text-muted-foreground max-w-md">
                Try adjusting your search or filters to find what you're looking for.
              </p>
            </div>
          ) : (
            <>
              <div className={cn(
                "gap-6",
                viewMode === "grid" 
                  ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3" 
                  : "flex flex-col space-y-4" // List view would need a dedicated list component, but we'll use cards for now with full width
              )}>
                {listResponse?.businesses.map(business => (
                  <div key={business.id} className={viewMode === "list" ? "h-auto md:h-64" : ""}>
                     <BusinessCard business={business} />
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {listResponse && listResponse.totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-12">
                  <button 
                    disabled={page === 1}
                    onClick={() => setPage(p => p - 1)}
                    className="px-4 py-2 border border-border bg-card rounded-lg font-medium disabled:opacity-50 hover:bg-muted transition-colors"
                  >
                    Previous
                  </button>
                  <span className="px-4 font-semibold">Page {page} of {listResponse.totalPages}</span>
                  <button 
                    disabled={page === listResponse.totalPages}
                    onClick={() => setPage(p => p + 1)}
                    className="px-4 py-2 border border-border bg-card rounded-lg font-medium disabled:opacity-50 hover:bg-muted transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
