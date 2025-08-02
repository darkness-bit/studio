import { SidebarProvider, Sidebar, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarTrigger, SidebarContent, SidebarInset, SidebarFooter } from "@/components/ui/sidebar";
import { User, ShoppingCart, LogOut, SlidersHorizontal, Package, Wrench, BookText } from "lucide-react";
import Link from 'next/link';
import { Logo } from "@/components/Logo";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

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
                  <User />
                  Supervisor
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/sales" asChild>
                <Link href="/dashboard/sales">
                  <SlidersHorizontal />
                  Admin
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/installation-progress" asChild>
                <Link href="/dashboard/installation-progress">
                  <Wrench />
                  Teknisi
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/stock" asChild>
                <Link href="/dashboard/stock">
                  <Package />
                  Stock Barang
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/journal" asChild>
                <Link href="/dashboard/journal">
                  <BookText />
                  Jurnal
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
            <SheetContent className="p-0">
              <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
               <SidebarHeader>
                  <Logo />
                </SidebarHeader>
                 <SidebarContent>
                    <SidebarMenu>
                       <SidebarMenuItem>
                        <SidebarMenuButton href="/dashboard" asChild>
                          <Link href="/dashboard">
                            <User />
                            Supervisor
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                      <SidebarMenuItem>
                        <SidebarMenuButton href="/dashboard/sales" asChild>
                          <Link href="/dashboard/sales">
                            <SlidersHorizontal />
                            Admin
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                      <SidebarMenuItem>
                        <SidebarMenuButton href="/dashboard/installation-progress" asChild>
                          <Link href="/dashboard/installation-progress">
                            <Wrench />
                            Teknisi
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                       <SidebarMenuItem>
                        <SidebarMenuButton href="/dashboard/stock" asChild>
                          <Link href="/dashboard/stock">
                            <Package />
                            Stock Barang
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                       <SidebarMenuItem>
                        <SidebarMenuButton href="/dashboard/journal" asChild>
                          <Link href="/dashboard/journal">
                            <BookText />
                            Jurnal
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
