import Link from "next/link"
import {
  Home,
  LineChart,
  FilePlus,
  LogOut,
  Leaf
} from "lucide-react"

import { Button } from "@/components/ui/button"
import type { User } from "@/lib/definitions"
import { logout } from "@/lib/actions"
import { cn } from "@/lib/utils"

interface AppSidebarProps {
    user: User;
}

export default function AppSidebar({ user }: AppSidebarProps) {
  const isAdmin = user.role === 'admin';
  const isCustomer = user.role === 'customer';

  return (
    <div className={cn("hidden border-r bg-card md:block")}>
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="">EcoTrack Support</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <Home className="h-4 w-4" />
              Dashboard
            </Link>
            
            {isCustomer && (
              <Link
                href="/dashboard/complaints/new"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <FilePlus className="h-4 w-4" />
                New Complaint
              </Link>
            )}

            {isAdmin && (
              <Link
                href="/dashboard/reports"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <LineChart className="h-4 w-4" />
                Reports
              </Link>
            )}
          </nav>
        </div>
        <div className="mt-auto p-4">
            <form action={logout}>
                <Button type="submit" variant="ghost" className="w-full justify-start gap-3">
                    <LogOut className="h-4 w-4" />
                    Logout
                </Button>
            </form>
        </div>
      </div>
    </div>
  )
}
