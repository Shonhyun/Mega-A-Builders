"use client"

export function DashboardHeader({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <div className="mb-6 sm:mb-8 lg:mb-10 animate-in fade-in slide-in-from-top-3 duration-700">
      <div className="space-y-2 sm:space-y-3">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-tight">
          {title}
        </h1>
        {description && (
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-medium max-w-2xl">
            {description}
          </p>
        )}
      </div>
      {/* Decorative line */}
      <div className="mt-4 sm:mt-5 lg:mt-6 h-1 w-20 sm:w-24 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
    </div>
  )
}
