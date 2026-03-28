import { useParams, Link } from "wouter";
import { useGetWilaya } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { formatCode } from "@/lib/utils";
import { BusinessCard } from "@/components/business-card";
import { MapPin, Users, Map as MapIcon, ArrowLeft, Building2 } from "lucide-react";

export function WilayaDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: wilaya, isLoading, isError } = useGetWilaya(Number(id));

  if (isLoading) return <div className="min-h-screen pt-32 text-center text-xl font-bold">Loading wilaya info...</div>;
  if (isError || !wilaya) return <div className="min-h-screen pt-32 text-center text-xl font-bold text-destructive">Wilaya not found</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background pb-24">
      {/* Wilaya Header */}
      <div className="bg-primary text-white pt-12 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-10 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link href="/wilayas" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Wilayas
          </Link>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="w-32 h-32 bg-white/10 backdrop-blur-md rounded-3xl border-2 border-white/20 flex flex-col items-center justify-center shadow-2xl">
              <span className="text-sm font-semibold opacity-80 uppercase tracking-widest mb-1">Code</span>
              <span className="text-5xl font-display font-bold">{formatCode(wilaya.code)}</span>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-accent text-white text-xs font-bold rounded-full">
                  {wilaya.region} Region
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-2">{wilaya.name}</h1>
              <p className="text-2xl font-arabic opacity-90">{wilaya.nameAr} - {wilaya.nameFr}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card rounded-2xl p-6 shadow-xl border border-border flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-semibold">Capital</p>
              <p className="font-bold text-foreground text-lg">{wilaya.capital}</p>
            </div>
          </div>
          
          <div className="bg-card rounded-2xl p-6 shadow-xl border border-border flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-semibold">Population</p>
              <p className="font-bold text-foreground text-lg">{wilaya.population?.toLocaleString() || 'N/A'}</p>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-xl border border-border flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 text-green-600 flex items-center justify-center">
              <MapIcon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-semibold">Area</p>
              <p className="font-bold text-foreground text-lg">{wilaya.area?.toLocaleString() || 'N/A'} km²</p>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-xl border border-border flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-semibold">Listed Businesses</p>
              <p className="font-bold text-foreground text-lg">{wilaya.businessCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Businesses in this Wilaya */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8 border-b border-border/50 pb-4">
          <h2 className="text-2xl font-display font-bold text-foreground">
            Businesses in {wilaya.name}
          </h2>
          <Link href={`/directory?wilayaId=${wilaya.id}`} className="text-primary font-bold hover:underline">
            View All in Directory
          </Link>
        </div>

        {wilaya.businesses && wilaya.businesses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wilaya.businesses.map(business => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/50 rounded-2xl border border-border border-dashed">
            <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-bold text-foreground">No businesses listed yet</h3>
            <p className="text-muted-foreground mb-6">Be the first to add a business in {wilaya.name}.</p>
            <button className="px-6 py-2 bg-primary text-white rounded-xl font-bold shadow-lg hover:bg-primary/90 transition-colors">
              Add Business
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
