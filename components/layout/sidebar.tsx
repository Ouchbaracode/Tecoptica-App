"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  ScanFace,
  Package,
  Settings,
  LogOut
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select"

const sidebarLinks = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/orders", label: "Orders", icon: ShoppingCart },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/ai-consultations", label: "AI Consultations", icon: ScanFace },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-background flex flex-col">
      {/* Header: Store Switcher */}
      <div className="p-4 border-b h-16 flex items-center">
        <Select defaultValue="azhar">
          <SelectTrigger className="w-full border-none shadow-none bg-transparent hover:bg-accent/50 transition-colors focus:ring-0 px-2 h-auto py-1">
            <div className="flex items-center gap-2 text-left w-full">
               <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <ScanFace className="h-5 w-5" />
               </div>
               <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Optique Al Azhar</span>
                  <span className="truncate text-xs text-muted-foreground">Store #001</span>
               </div>
            </div>
          </SelectTrigger>
          <SelectContent>
             <SelectItem value="azhar">Optique Al Azhar</SelectItem>
             <SelectItem value="maarif">Optique Maarif</SelectItem>
             <SelectItem value="agdal">Optique Agdal</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
        <div className="px-3 mb-2">
           <h2 className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">Menu</h2>
        </div>
        {sidebarLinks.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href))

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          )
        })}
      </nav>

      {/* Footer: User Profile */}
      <div className="border-t p-4">
        <div className="flex items-center gap-3 w-full rounded-lg px-2 py-2 hover:bg-accent/50 transition-colors cursor-pointer group">
          <Avatar className="h-9 w-9 border">
            <AvatarImage src="/placeholder-user.jpg" alt="User" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col flex-1 text-left text-sm">
             <span className="truncate font-medium group-hover:text-primary transition-colors">John Doe</span>
             <span className="truncate text-xs text-muted-foreground">Owner</span>
          </div>
          <LogOut className="h-4 w-4 text-muted-foreground group-hover:text-destructive transition-colors" />
        </div>
      </div>
    </aside>
  )
}
