import { useParams, Link } from "wouter";
import { useGetBusiness } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { 
  MapPin, Phone, Mail, Globe, Star, CheckCircle, Clock, 
  Share2, Heart, Flag, Facebook, Instagram, Twitter, Linkedin, Building2, ChevronRight
} from "lucide-react";
import { formatCode } from "@/lib/utils";
import { BusinessCard } from "@/components/business-card";

export function BusinessDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: business, isLoading, isError } = useGetBusiness(Number(id));

  if (isLoading) return <div className="min-h-screen pt-32 text-center text-xl font-bold">Loading profile...</div>;
  if (isError || !business) return <div className="min-h-screen pt-32 text-center text-xl font-bold text-destructive">Business not found</div>;

  const coverImg = business.coverUrl || `https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=600&fit=crop`;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-muted/30 pb-24">
      {/* Cover Image */}
      <div className="relative h-[40vh] min-h-[300px] w-full bg-foreground overflow-hidden">
        {/* business cover */}
        <img src={coverImg} alt={business.name} className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        {/* Action Buttons */}
        <div className="absolute top-8 right-8 flex gap-3 z-10">
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors">
            <Heart className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-32 z-20">
        
        {/* Breadcrumb */}
        <nav className="hidden md:flex items-center gap-2 text-sm text-white/80 mb-6 font-medium">
          <Link href="/" className="hover:text-white">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/directory" className="hover:text-white">Directory</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/directory?categoryId=${business.categoryId}`} className="hover:text-white">{business.categoryName}</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white opacity-50">{business.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header Card */}
            <div className="bg-card rounded-2xl shadow-xl border border-border/50 p-6 sm:p-8 relative">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Logo */}
                <div className="w-32 h-32 rounded-2xl bg-white border-4 border-card shadow-lg shrink-0 flex items-center justify-center overflow-hidden -mt-16 sm:mt-0 relative z-10">
                  {business.logoUrl ? (
                    <img src={business.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                  ) : (
                    <Building2 className="w-16 h-16 text-primary/30" />
                  )}
                </div>

                <div className="flex-1 pt-2 sm:pt-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full flex items-center gap-1">
                          {business.categoryIcon} {business.categoryName}
                        </span>
                        {business.isVerified && (
                          <span className="px-3 py-1 bg-green-500/10 text-green-600 text-xs font-bold rounded-full flex items-center gap-1">
                            <CheckCircle className="w-3.5 h-3.5" /> Verified
                          </span>
                        )}
                      </div>
                      <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-1">{business.name}</h1>
                      {business.nameAr && (
                        <h2 className="text-xl font-arabic font-semibold text-muted-foreground">{business.nameAr}</h2>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center text-foreground font-bold bg-muted px-3 py-1.5 rounded-lg">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1.5" />
                      {business.rating.toFixed(1)} <span className="text-muted-foreground ml-1 font-normal">({business.reviewCount} reviews)</span>
                    </div>
                    
                    <Link href={`/wilayas/${business.wilayaId}`} className="flex items-center gap-1.5 hover:text-primary transition-colors font-medium">
                      <div className="bg-primary/10 text-primary rounded px-2 py-0.5 text-xs font-bold">{formatCode(business.wilayaCode)}</div>
                      {business.wilayaName}
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* About / Description */}
            <div className="bg-card rounded-2xl shadow-sm border border-border/50 p-6 sm:p-8">
              <h3 className="text-xl font-display font-bold text-foreground mb-4">About the Business</h3>
              <div className="prose max-w-none text-muted-foreground leading-relaxed">
                <p>{business.description}</p>
              </div>
            </div>

            {/* Related Businesses */}
            {business.relatedBusinesses && business.relatedBusinesses.length > 0 && (
              <div>
                <h3 className="text-2xl font-display font-bold text-foreground mb-6">Similar Businesses</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {business.relatedBusinesses.map(rel => (
                    <BusinessCard key={rel.id} business={rel} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info Card */}
            <div className="bg-card rounded-2xl shadow-xl border border-border/50 p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4 pointer-events-none" />
              <h3 className="text-lg font-display font-bold text-foreground mb-6">Contact Information</h3>
              
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Address</p>
                    <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{business.address}</p>
                  </div>
                </div>

                {business.phone && (
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-600 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Phone</p>
                      <a href={`tel:${business.phone}`} className="text-sm text-primary hover:underline font-medium mt-0.5 block">{business.phone}</a>
                    </div>
                  </div>
                )}

                {business.email && (
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Email</p>
                      <a href={`mailto:${business.email}`} className="text-sm text-primary hover:underline font-medium mt-0.5 block">{business.email}</a>
                    </div>
                  </div>
                )}

                {business.website && (
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Website</p>
                      <a href={business.website} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline font-medium mt-0.5 block break-all">
                        {business.website.replace(/^https?:\/\//, '')}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-border/50">
                <button className="w-full py-3 bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl font-bold shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all">
                  Contact Business
                </button>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-card rounded-2xl shadow-sm border border-border/50 p-2 h-64 relative overflow-hidden flex flex-col items-center justify-center">
              {/* This would be an actual map integration like react-leaflet in prod */}
              <div className="absolute inset-0 bg-muted/50" />
              <MapPin className="w-12 h-12 text-primary relative z-10 mb-2 drop-shadow-md" />
              <p className="relative z-10 font-bold text-foreground">Interactive Map View</p>
              <p className="relative z-10 text-xs text-muted-foreground mt-1 text-center px-4">
                Coordinates: {business.latitude || '36.7538'}, {business.longitude || '3.0588'}
              </p>
            </div>

            {/* Hours */}
            {business.openingHours && (
              <div className="bg-card rounded-2xl shadow-sm border border-border/50 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-muted-foreground" />
                  <h3 className="text-lg font-display font-bold text-foreground">Opening Hours</h3>
                </div>
                <p className="text-sm text-muted-foreground whitespace-pre-line bg-muted/50 p-4 rounded-xl border border-border/50">
                  {business.openingHours}
                </p>
              </div>
            )}

            {/* Social Media */}
            {business.socialMedia && Object.keys(business.socialMedia).length > 0 && (
              <div className="bg-card rounded-2xl shadow-sm border border-border/50 p-6">
                <h3 className="text-lg font-display font-bold text-foreground mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {business.socialMedia.facebook && (
                    <a href={business.socialMedia.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                      <Facebook className="w-5 h-5" />
                    </a>
                  )}
                  {business.socialMedia.instagram && (
                    <a href={business.socialMedia.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-pink-600/10 text-pink-600 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                  )}
                  {business.socialMedia.twitter && (
                    <a href={business.socialMedia.twitter} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                  )}
                  {business.socialMedia.linkedin && (
                    <a href={business.socialMedia.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-blue-700/10 text-blue-700 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <button className="w-full flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground hover:text-destructive transition-colors font-medium">
              <Flag className="w-4 h-4" /> Report this listing
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
