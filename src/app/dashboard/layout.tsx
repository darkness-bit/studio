
'use client'

import { SidebarProvider, Sidebar, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarTrigger, SidebarContent, SidebarInset, SidebarFooter } from "@/components/ui/sidebar";
import { User, ShoppingCart, LogOut, SlidersHorizontal, Package, Wrench, BookText, BadgePercent } from "lucide-react";
import Link from 'next/link';
import { Logo } from "@/components/Logo";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useSearchParams } from "next/navigation";

const menuConfig = {
  supervisor: [
    { href: "/dashboard", icon: <User />, label: "Supervisor", role: "supervisor" },
    { href: "/dashboard/sales", icon: <SlidersHorizontal />, label: "CS", role: "supervisor" },
    { href: "/dashboard/installation-progress", icon: <Wrench />, label: "Teknisi", role: "supervisor" },
    { href: "/dashboard/stock", icon: <Package />, label: "Stock Barang", role: "supervisor" },
    { href: "/dashboard/journal", icon: <BookText />, label: "Jurnal", role: "supervisor" },
    { href: "/dashboard/commission", icon: <BadgePercent />, label: "Komisi", role: "supervisor" },
  ],
  admin: [
    { href: "/dashboard/sales", icon: <SlidersHorizontal />, label: "CS", role: "admin" },
    { href: "/dashboard/installation-progress", icon: <Wrench />, label: "Teknisi", role: "admin" },
    { href: "/dashboard/stock", icon: <Package />, label: "Stock Barang", role: "admin" },
    { href: "/dashboard/journal", icon: <BookText />, label: "Jurnal", role: "admin" },
    { href: "/dashboard/commission", icon: <BadgePercent />, label: "Komisi", role: "admin" },
  ],
  technician: [
    { href: "/dashboard/installation-progress", icon: <Wrench />, label: "Teknisi", role: "technician" },
    { href: "/dashboard/stock", icon: <Package />, label: "Stock Barang", role: "technician" },
    { href: "/dashboard/journal", icon: <BookText />, label: "Jurnal", role: "technician" },
  ],
};

function MenuItems({ role }: { role: keyof typeof menuConfig }) {
  const items = menuConfig[role] || [];
  
  return (
    <>
      {items.map(item => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton href={`${item.href}?role=${item.role}`} asChild>
            <Link href={`${item.href}?role=${item.role}`}>
              {item.icon}
              {item.label}
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const searchParams = useSearchParams();
  const role = (searchParams.get('role') as keyof typeof menuConfig) || 'technician'; // Default to technician if no role

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <MenuItems role={role} />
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
            <SheetContent className="p-0">
              <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
               <SidebarHeader>
                  <Logo />
                </SidebarHeader>
                 <SidebarContent>
                    <SidebarMenu>
                      <MenuItems role={role} />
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
            </SheetContent>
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
