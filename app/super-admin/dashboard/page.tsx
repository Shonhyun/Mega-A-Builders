"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useData } from "@/lib/data-context"
import { Button } from "@/components/ui/button"
import { 
  Briefcase, 
  Users, 
  Wrench, 
  Package, 
  TrendingUp, 
  Activity,
  CheckCircle2,
  Clock,
  AlertCircle,
  BarChart3,
  Plus,
  ArrowRight
} from "lucide-react"
import Link from "next/link"

export default function SuperAdminDashboard() {
  const { employees, engineers, projects, tools, materials, progressReports } = useData()

  const ongoingProjects = projects.filter((p) => p.status === "ongoing").length
  const completedProjects = projects.filter((p) => p.status === "completed").length
  const planningProjects = projects.filter((p) => p.status === "planning").length
  const activeEmployees = employees.filter((e) => e.status === "active").length
  const activeEngineers = engineers.filter((e) => e.status === "active").length
  const totalInventory = tools.length + materials.length

  const mainStats = [
    {
      title: "Total Projects",
      value: projects.length,
      subtitle: `${ongoingProjects} active now`,
      icon: Briefcase,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
      href: "/admin/projects"
    },
    {
      title: "Workforce",
      value: employees.length + engineers.length,
      subtitle: `${activeEmployees} employees, ${activeEngineers} engineers`,
      icon: Users,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
      href: "/admin/employees"
    },
    {
      title: "Site Engineers",
      value: engineers.length,
      subtitle: `${activeEngineers} active engineers`,
      icon: Wrench,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20",
      href: "/admin/engineers"
    },
    {
      title: "Inventory",
      value: totalInventory,
      subtitle: `${tools.length} tools, ${materials.length} materials`,
      icon: Package,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/20",
      href: "/admin/tools-materials"
    },
  ]

  const projectStats = [
    {
      label: "Ongoing",
      value: ongoingProjects,
      icon: Activity,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      label: "Planning",
      value: planningProjects,
      icon: Clock,
      color: "text-yellow-600 dark:text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    {
      label: "Completed",
      value: completedProjects,
      icon: CheckCircle2,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10"
    },
  ]

  const quickActions = [
    { href: "/admin/employees/new", label: "Add Employee", icon: Users },
    { href: "/admin/engineers/new", label: "Add Engineer", icon: Wrench },
    { href: "/admin/projects/new", label: "New Project", icon: Briefcase },
    { href: "/admin/inventory/new", label: "Add Inventory", icon: Package },
    { href: "/admin/reports", label: "View Reports", icon: BarChart3 },
  ]

  return (
    <>
      <DashboardHeader
        title="System Overview 📊"
        description="Complete management dashboard for Mega A Builders"
      />

      {/* Main Stats Grid - Large Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 mb-6 sm:mb-8">
        {mainStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Link key={stat.title} href={stat.href}>
              <Card 
                style={{ animationDelay: `${index * 100}ms` }}
                className={`border ${stat.borderColor} bg-card/50 backdrop-blur-sm hover-lift animate-in fade-in slide-in-from-bottom-4 duration-500 cursor-pointer group`}
              >
                <CardContent className="p-4 sm:p-5 md:p-6">
                  <div className="flex items-start justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className={`p-2.5 sm:p-3 md:p-4 rounded-2xl ${stat.bgColor} shadow-sm group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 ${stat.color}`} />
                    </div>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground/0 group-hover:text-muted-foreground group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-muted-foreground font-semibold uppercase tracking-wide mb-1.5 sm:mb-2 truncate">
                      {stat.title}
                    </p>
                    <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1.5 sm:mb-2 tracking-tight">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground font-medium line-clamp-2">
                      {stat.subtitle}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Project Status Breakdown */}
      <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift mb-6 sm:mb-8">
        <CardHeader className="p-4 sm:p-5 md:p-6">
          <CardTitle className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg font-bold">
            <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            </div>
            <span className="truncate">Project Status Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 md:p-6 pt-0">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {projectStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div 
                  key={stat.label}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className={`p-5 sm:p-6 rounded-2xl ${stat.bgColor} border border-transparent hover:border-primary/30 transition-all duration-300 hover-lift animate-in fade-in slide-in-from-bottom-3`}
                >
                  <div className="flex items-center gap-3 sm:gap-4 mb-3">
                    <div className={`p-2.5 sm:p-3 rounded-xl bg-background/50 shadow-sm`}>
                      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm text-muted-foreground font-semibold uppercase tracking-wide">
                        {stat.label}
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold text-foreground mt-1">
                        {stat.value}
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-background/50 rounded-full h-2 mt-3">
                    <div 
                      className={`h-2 rounded-full ${stat.bgColor.replace('/10', '/50')}`}
                      style={{ width: `${(stat.value / projects.length) * 100 || 0}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Section */}
      <Card className="border-border bg-gradient-to-br from-primary/5 via-card/50 to-secondary/5 backdrop-blur-sm hover-lift mb-6 sm:mb-8">
        <CardHeader className="p-4 sm:p-5 md:p-6">
          <CardTitle className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg font-bold">
            <div className="p-2 rounded-lg bg-primary/20 flex-shrink-0">
              <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            </div>
            <span className="truncate">Quick Actions</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 md:p-6 pt-0">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <Link key={action.href} href={action.href}>
                  <div
                    style={{ animationDelay: `${index * 50}ms` }}
                    className="group p-4 sm:p-5 rounded-2xl bg-card/80 hover:bg-card border border-border hover:border-primary/30 transition-all duration-300 hover-lift animate-in fade-in slide-in-from-bottom-2 text-center"
                  >
                    <div className="inline-flex p-3 sm:p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors mb-3">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary group-hover:scale-110 transition-transform" />
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {action.label}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity & Latest Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
        {/* Recent Activity */}
        <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift">
          <CardHeader className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg font-bold">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                </div>
                Recent Activity
              </CardTitle>
              <Link href="/admin/reports">
                <Button size="sm" variant="ghost" className="text-xs hover:text-primary">
                  View All →
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 lg:p-6 pt-0">
            <div className="space-y-4">
              {progressReports.slice(0, 5).map((report, index) => (
                <div 
                  key={report.id} 
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="flex items-start gap-3 p-3 sm:p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-all duration-300 hover-lift animate-in fade-in slide-in-from-left-2"
                >
                  <div className="p-2 rounded-lg bg-accent/10 flex-shrink-0">
                    <Activity className="w-4 h-4 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{report.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{report.engineerName}</p>
                    <p className="text-xs text-muted-foreground/80">{report.reportDate}</p>
                  </div>
                </div>
              ))}
              {progressReports.length === 0 && (
                <div className="text-center py-8">
                  <AlertCircle className="w-8 h-8 text-muted-foreground/50 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No recent activity</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Latest Projects */}
        <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift">
          <CardHeader className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg font-bold">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
                </div>
                Latest Projects
              </CardTitle>
              <Link href="/admin/projects">
                <Button size="sm" variant="ghost" className="text-xs hover:text-primary">
                  View All →
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 lg:p-6 pt-0">
            <div className="space-y-3 sm:space-y-4">
              {projects.slice(0, 5).map((project, index) => (
                <Link key={project.id} href={`/admin/projects/${project.id}`}>
                  <div 
                    style={{ animationDelay: `${index * 100}ms` }}
                    className="group p-4 sm:p-5 rounded-xl bg-gradient-to-br from-background to-background/50 border border-border hover:border-primary/30 transition-all duration-300 hover-lift animate-in fade-in slide-in-from-right-2"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-foreground text-sm truncate group-hover:text-primary transition-colors">
                          {project.projectName}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1 truncate">
                          {project.projectCode}
                        </p>
                      </div>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-semibold flex-shrink-0 ${
                          project.status === "ongoing"
                            ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20"
                            : project.status === "completed"
                              ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                              : project.status === "planning"
                                ? "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20"
                                : "bg-gray-500/10 text-gray-600 dark:text-gray-400 border border-gray-500/20"
                        }`}
                      >
                        {project.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate font-medium">
                      📍 {project.location}
                    </p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
                      <span className="text-xs text-muted-foreground font-medium">
                        👥 {project.assignedEmployees.length} members
                      </span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </Link>
              ))}
              {projects.length === 0 && (
                <div className="text-center py-8">
                  <Briefcase className="w-8 h-8 text-muted-foreground/50 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No projects yet</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
