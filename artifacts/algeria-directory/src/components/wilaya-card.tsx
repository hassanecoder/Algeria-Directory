import { Link } from "wouter";
import { Building2, Map } from "lucide-react";
import { formatCode, cn } from "@/lib/utils";
import type { Wilaya } from "@workspace/api-client-react";

export function WilayaCard({ wilaya, featured = false }: { wilaya: Wilaya, featured?: boolean }) {
  return (
    <Link href={`/wilayas/${wilaya.id}`}>
      <div className={cn(
        "group relative overflow-hidden rounded-2xl border transition-all duration-300 flex items-center p-4 gap-4",
        featured 
          ? "bg-gradient-to-br from-primary to-primary/80 border-transparent text-white shadow-xl hover:-translate-y-1 hover:shadow-primary/30" 
          : "bg-card border-border hover:border-primary/50 hover:shadow-lg hover:-translate-y-1"
      )}>
        
        {/* Wilaya Badge */}
        <div className={cn(
          "w-14 h-14 rounded-xl flex flex-col items-center justify-center shrink-0 font-display font-bold text-xl shadow-inner",
          featured ? "bg-white/20 text-white" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors"
        )}>
          {formatCode(wilaya.code)}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className={cn(
            "font-display font-bold text-lg truncate",
            featured ? "text-white" : "text-foreground"
          )}>
            {wilaya.name}
          </h3>
          <p className={cn(
            "font-arabic text-sm truncate opacity-80",
            featured ? "text-white" : "text-muted-foreground"
          )}>
            {wilaya.nameAr}
          </p>
        </div>

        <div className={cn(
          "flex flex-col items-end shrink-0 text-sm",
          featured ? "text-white/90" : "text-muted-foreground"
        )}>
          <div className="flex items-center gap-1 font-semibold">
            <Building2 className="w-4 h-4" />
            <span>{wilaya.businessCount}</span>
          </div>
          <span className="text-xs opacity-70">Businesses</span>
        </div>

        {/* Decorative background element */}
        <Map className={cn(
          "absolute -bottom-6 -right-4 w-32 h-32 opacity-5 pointer-events-none transform -rotate-12 transition-transform duration-500 group-hover:rotate-0",
          featured ? "text-white" : "text-primary"
        )} />
      </div>
    </Link>
  );
}
