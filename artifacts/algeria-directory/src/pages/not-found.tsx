import { Link } from "wouter";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="min-h-[80vh] w-full flex items-center justify-center"
    >
      <div className="text-center bg-card p-12 rounded-3xl shadow-xl border border-border/50 max-w-md w-full mx-4">
        <div className="w-24 h-24 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-display font-bold text-foreground mb-2">404</h1>
        <p className="text-xl text-muted-foreground mb-8">Page not found</p>
        <p className="text-sm text-muted-foreground mb-8 max-w-xs mx-auto">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link href="/">
          <span className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/20 cursor-pointer">
            <ArrowLeft className="w-5 h-5" /> Return Home
          </span>
        </Link>
      </div>
    </motion.div>
  );
}
