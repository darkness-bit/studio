import { SidebarProvider, Sidebar, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarTrigger, SidebarContent, SidebarInset, SidebarFooter } from "@/components/ui/sidebar";
import { Home, ShoppingCart, LogOut, SlidersHorizontal, Package } from "lucide-react";
import Link from 'next/link';
import { Logo } from "@/components/Logo";
import { Sheet, SheetTitle } from "@/components/ui/sheet";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard" asChild>
                <Link href="/dashboard">
                  <Package />
                  Stock Barang
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/sales" asChild>
                <Link href="/dashboard/sales">
                  <ShoppingCart />
                  Penjualan
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/installation-progress" asChild>
                <Link href="/dashboard/installation-progress">
                  <SlidersHorizontal />
                  Progres Pemasangan
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
           <SidebarMenu>
             <SidebarMenuItem>
                <SidebarMenuButton href="/login" asChild>
                  <Link href="/login">
                    <LogOut />
                    Log Out
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
           </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="p-4 flex items-center gap-2 md:hidden border-b sticky top-0 bg-background z-10">
          <SidebarTrigger />
          <Sheet>
            <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
          </Sheet>
          <h2 className="text-lg font-semibold">MMSBIZ</h2>
        </header>
        <main className="p-4 md:p-6">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
