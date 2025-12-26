"use client"

import { Suspense } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/data-context"
import { Plus, Search } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

function ProjectsContent() {
  const { projects } = useData()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("")

  const filtered = projects.filter((proj) => {
    const matchSearch =
      proj.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proj.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchStatus = !filterStatus || proj.status === filterStatus
    return matchSearch && matchStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ongoing":
        return "bg-green-500/10 text-green-500"
      case "completed":
        return "bg-blue-500/10 text-blue-500"
      case "planning":
        return "bg-yellow-500/10 text-yellow-500"
      case "on_hold":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  return (
    <>
      <DashboardHeader title="Projects" description="Manage your construction projects" />

      <Card className="border-border bg-card mb-4 sm:mb-6">
        <CardContent className="p-3 sm:p-6">
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="w-full">
              <label className="text-xs sm:text-sm font-medium block mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background border-border text-xs sm:text-sm py-2 sm:py-2.5"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 sm:py-2.5 rounded-lg bg-background border border-border text-foreground text-xs sm:text-sm"
              >
                <option value="">All Status</option>
                <option value="planning">Planning</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="on_hold">On Hold</option>
              </select>
              <Link href="/admin/projects/new" className="sm:col-span-2 md:col-span-1">
                <Button className="bg-primary hover:bg-primary/90 w-full text-xs sm:text-sm py-2 sm:py-2.5">
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-8">
            <p className="text-muted-foreground text-sm">No projects found</p>
          </div>
        ) : (
          filtered.map((project) => (
            <Card
              key={project.id}
              className="border-border bg-card hover:border-primary/30 transition-colors flex flex-col"
            >
              <CardContent className="p-3 sm:p-6 flex flex-col h-full">
                <div className="flex items-start justify-between gap-2 mb-2 sm:mb-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-foreground text-sm sm:text-base truncate">
                      {project.projectName}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{project.projectCode}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium flex-shrink-0 ${getStatusColor(project.status)}`}
                  >
                    {project.status.replace("_", " ").toUpperCase()}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-2">{project.location}</p>

                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-4 text-xs sm:text-sm flex-1">
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Budget:</span>
                    <span className="font-medium truncate">₱{(project.budget / 1000000).toFixed(1)}M</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Team:</span>
                    <span className="font-medium">{project.assignedEmployees.length}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium text-xs truncate">
                      {new Date(project.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })} -
                      {new Date(project.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                </div>

                <Link href={`/admin/projects/${project.id}`} className="mt-auto">
                  <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-xs sm:text-sm py-2 sm:py-2.5">
                    View Details
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </>
  )
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={null}>
      <ProjectsContent />
    </Suspense>
  )
}
