"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useTheme } from "@/lib/theme-context"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, Briefcase, Package, FileText, LogOut, Menu, X, Moon, Sun, Wrench } from "lucide-react"
import { useState } from "react"

const MENU_ITEMS = {
  super_admin: [
    { href: "/super-admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/employees", label: "Employees", icon: Users },
    { href: "/admin/engineers", label: "Engineers", icon: Wrench },
    { href: "/admin/projects", label: "Projects", icon: Briefcase },
    { href: "/admin/tools-materials", label: "Tools & Materials", icon: Package },
    { href: "/super-admin/reports", label: "Reports", icon: FileText },
  ],
  admin: [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/employees", label: "Employees", icon: Users },
    { href: "/admin/engineers", label: "Engineers", icon: Wrench },
    { href: "/admin/projects", label: "Projects", icon: Briefcase },
    { href: "/admin/tools-materials", label: "Tools & Materials", icon: Package },
    { href: "/admin/reports", label: "Reports", icon: FileText },
  ],
  engineer: [
    { href: "/engineer/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/engineer/projects", label: "My Projects", icon: Briefcase },
    { href: "/engineer/progress", label: "Progress Reports", icon: FileText },
  ],
}

export function Sidebar() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  if (!user) return null

  const menuItems = MENU_ITEMS[user.role] || []

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-card to-card/80 backdrop-blur-sm border border-border hover:border-primary/50 shadow-lg hover:shadow-xl transition-all duration-300 hover-lift active:scale-95"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden animate-in fade-in duration-300" 
          onClick={() => setIsOpen(false)} 
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-card via-card to-card/95 backdrop-blur-xl border-r border-border/50 flex flex-col transition-all duration-300 md:translate-x-0 shadow-2xl md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } z-40`}
      >
        {/* Header/Logo */}
        <div className="p-5 sm:p-6 border-b border-border/50 bg-gradient-to-r from-primary/5 to-secondary/5">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/25">
              <span className="text-xl sm:text-2xl">🏗️</span>
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-foreground text-base sm:text-lg truncate tracking-tight">Mega A Builders</h1>
              <p className="text-xs text-muted-foreground font-medium">Management System</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-3 sm:p-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            const isActive = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{ animationDelay: `${index * 50}ms` }}
                className={`group flex items-center gap-3 sm:gap-3.5 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-all duration-300 text-sm sm:text-base animate-in fade-in slide-in-from-left-2 ${
                  isActive
                    ? "bg-gradient-to-r from-primary/15 to-primary/10 text-primary border border-primary/30 font-semibold shadow-sm shadow-primary/10"
                    : "text-muted-foreground hover:bg-gradient-to-r hover:from-background hover:to-muted/50 hover:text-foreground font-medium hover-lift"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                <span className="truncate">{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Footer - User Profile & Actions */}
        <div className="p-3 sm:p-4 border-t border-border/50 space-y-3 bg-gradient-to-r from-primary/5 to-secondary/5">
          {/* User Info Card */}
          <div className="px-3 sm:px-4 py-3 sm:py-3.5 rounded-xl bg-gradient-to-br from-background to-background/50 border border-border/50 shadow-sm">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Signed in as</p>
            <p className="text-sm sm:text-base font-bold text-foreground mt-1.5 truncate">{user.name}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <p className="text-xs text-muted-foreground capitalize truncate font-medium">
                {user.role.replace("_", " ")}
              </p>
            </div>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-background to-muted/50 hover:from-muted/50 hover:to-muted transition-all duration-300 text-sm font-semibold hover-lift shadow-sm"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-yellow-500" />
                <span className="truncate">Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-blue-600" />
                <span className="truncate">Dark Mode</span>
              </>
            )}
          </button>

          {/* Logout Button */}
          <Button
            onClick={logout}
            variant="outline"
            className="w-full justify-start bg-gradient-to-r from-destructive/10 to-destructive/5 hover:from-destructive/20 hover:to-destructive/15 border-destructive/30 text-destructive hover:text-destructive text-sm font-semibold h-auto py-2.5 sm:py-3 rounded-xl hover-lift shadow-sm"
          >
            <LogOut className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" />
            <span className="truncate">Logout</span>
          </Button>
        </div>
      </aside>
    </>
  )
}
