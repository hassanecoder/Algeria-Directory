import { Link } from "wouter";
import { Star, MapPin, CheckCircle, Store } from "lucide-react";
import { formatCode } from "@/lib/utils";
import type { Business } from "@workspace/api-client-react";

export function BusinessCard({ business }: { business: Business }) {
  // Using unsplash placeholder if no coverUrl
  const coverImg = business.coverUrl || `https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop`;
  const logoImg = business.logoUrl;

  return (
    <Link href={`/businesses/${business.id}`}>
      <div className="group h-full bg-card rounded-2xl border border-border/50 overflow-hidden shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300 flex flex-col">
        {/* Cover Image Area */}
        <div className="relative h-48 w-full bg-muted overflow-hidden">
          {/* business cover architecture office */}
          <img 
            src={coverImg} 
            alt={business.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {business.isFeatured && (
              <span className="px-3 py-1 bg-accent text-white text-xs font-bold rounded-full shadow-lg">
                Featured
              </span>
            )}
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold rounded-full border border-white/20">
              {business.categoryIcon} {business.categoryName}
            </span>
          </div>

          <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur text-foreground px-2.5 py-1 rounded-full text-xs font-bold shadow-lg">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            {business.rating.toFixed(1)} <span className="text-muted-foreground ml-1">({business.reviewCount})</span>
          </div>
        </div>

        {/* Content Area */}
        <div className="relative p-5 pt-10 flex-1 flex flex-col">
          {/* Logo overlapping cover */}
          <div className="absolute -top-8 left-5 w-16 h-16 rounded-xl bg-card border-4 border-card shadow-lg flex items-center justify-center overflow-hidden">
            {logoImg ? (
              <img src={logoImg} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              <Store className="w-8 h-8 text-primary/40" />
            )}
          </div>

          <div className="flex justify-between items-start mb-2 gap-4">
            <div>
              <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {business.name}
              </h3>
              {business.nameAr && (
                <p className="font-arabic font-semibold text-muted-foreground text-sm line-clamp-1">
                  {business.nameAr}
                </p>
              )}
            </div>
            {business.isVerified && (
              <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
            )}
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 mt-2 mb-4">
            {business.description}
          </p>

          <div className="mt-auto pt-4 border-t border-border/50 flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary font-bold text-xs shrink-0">
              {formatCode(business.wilayaCode)}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground">{business.wilayaName}</span>
              <div className="flex items-center text-xs text-muted-foreground">
                <MapPin className="w-3 h-3 mr-1 shrink-0" />
                <span className="line-clamp-1">{business.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
