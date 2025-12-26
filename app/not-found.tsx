import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-background to-purple-50 dark:from-gray-900 dark:via-background dark:to-gray-800 px-4 sm:px-6 lg:px-8">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="text-center space-y-6 sm:space-y-8 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="space-y-3 sm:space-y-4">
          <h1 className="text-7xl sm:text-8xl md:text-9xl font-bold bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent animate-in zoom-in duration-500">
            404
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-medium">
            Oops! Page not found
          </p>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto px-4">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        
        <Link href="/login">
          <Button className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover-lift">
            ← Back to Home
          </Button>
        </Link>
      </div>
    </div>
  )
}
