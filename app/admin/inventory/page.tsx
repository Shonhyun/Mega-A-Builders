"use client"

import { Suspense } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/data-context"
import { Plus, Search, Trash2, Edit } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

function InventoryContent() {
  const { inventory, deleteInventory } = useData()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("")
  const [filterStatus, setFilterStatus] = useState("")

  const filtered = inventory.filter((item) => {
    const matchSearch = item.itemName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchCategory = !filterCategory || item.category === filterCategory
    const matchStatus = !filterStatus || item.status === filterStatus
    return matchSearch && matchCategory && matchStatus
  })

  return (
    <>
      <DashboardHeader title="Inventory" description="Manage materials and tools" />

      <Card className="border-border bg-card mb-6">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background border-border"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-sm"
              >
                <option value="">All Categories</option>
                <option value="material">Material</option>
                <option value="tool">Tool</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-sm"
              >
                <option value="">All Status</option>
                <option value="available">Available</option>
                <option value="in_use">In Use</option>
                <option value="low_stock">Low Stock</option>
              </select>
            </div>
            <div className="flex items-end">
              <Link href="/admin/inventory/new" className="w-full">
                <Button className="bg-primary hover:bg-primary/90 w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Item
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border bg-card">
        <CardContent className="p-6">
          {filtered.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No inventory items found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Item Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Category</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Quantity</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item.id} className="border-b border-border hover:bg-background/50">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-foreground">{item.itemName}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{item.type}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-muted-foreground capitalize">{item.category}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium text-foreground">
                          {item.totalQuantity} {item.unit}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full ${
                            item.status === "available"
                              ? "bg-green-500/10 text-green-500"
                              : item.status === "in_use"
                                ? "bg-blue-500/10 text-blue-500"
                                : "bg-yellow-500/10 text-yellow-500"
                          }`}
                        >
                          {item.status.replace("_", " ").toUpperCase()}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <Link href={`/admin/inventory/${item.id}`}>
                            <Button size="sm" variant="ghost" className="h-8 px-2">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </Link>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              if (confirm("Delete this item?")) {
                                deleteInventory(item.id)
                              }
                            }}
                            className="h-8 px-2 text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  )
}

export default function InventoryPage() {
  return (
    <Suspense fallback={null}>
      <InventoryContent />
    </Suspense>
  )
}
