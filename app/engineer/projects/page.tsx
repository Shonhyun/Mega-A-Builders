"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import Link from "next/link"

export default function EngineerProjectsPage() {
  const { user } = useAuth()
  const { projects, employees: allEmployees } = useData()

  const engineer = allEmployees.find((e) => e.email === user?.email)
  const engineerId = engineer?.id

  const assignedProjects = projects.filter((p) => p.assignedEmployees.includes(engineerId || ""))

  return (
    <>
      <DashboardHeader title="My Projects" description="Projects assigned to you" />

      {assignedProjects.length === 0 ? (
        <Card className="border-border bg-card">
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">No projects assigned to you yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {assignedProjects.map((project) => (
            <Card key={project.id} className="border-border bg-card hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">{project.projectName}</h3>
                <p className="text-xs text-muted-foreground mb-4">{project.location}</p>

                <div className="space-y-3 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Client:</span>
                    <span className="font-medium">{project.clientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Budget:</span>
                    <span className="font-medium">₱{(project.budget / 1000000).toFixed(1)}M</span>
                  </div>
                </div>

                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    project.status === "ongoing" ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"
                  }`}
                >
                  {project.status.toUpperCase()}
                </span>

                <Link href={`/engineer/projects/${project.id}`}>
                  <Button size="sm" className="w-full bg-primary hover:bg-primary/90 mt-4">
                    View Details
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </>
  )
}
