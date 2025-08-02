
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Users, Wrench, DollarSign, Package, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Legend, Tooltip } from "recharts"

const installationData = [
  { id: 1, name: 'Pemasangan Produk A', progress: 20, technician: 'Budi', date: '2024-07-28', time: '10:15' },
  { id: 2, name: 'Pemasangan Produk B', progress: 50, technician: 'Andi', date: '2024-07-28', time: '11:30' },
  { id: 3, name: 'Pemasangan Produk C', progress: 0, technician: 'Siti', date: '2024-07-29', time: '09:00' },
  { id: 4, name: 'Pemasangan Produk D', progress: 90, technician: 'Eka', date: '2024-07-29', time: '15:45' },
];

const salesData = [
  { id: 1, name: 'Produk A', price: 150000, sales: 120, orderDate: '2024-07-25' },
  { id: 2, name: 'Produk B', price: 250000, sales: 80, orderDate: '2024-07-26' },
  { id: 3, name: 'Produk C', price: 350000, sales: 50, orderDate: '2024-07-26' },
  { id: 4, name: 'Produk D', price: 450000, sales: 30, orderDate: '2024-07-27' },
];

const chartData = [
  { month: "Jan", sales: 186, revenue: 80 },
  { month: "Feb", sales: 305, revenue: 200 },
  { month: "Mar", sales: 237, revenue: 120 },
  { month: "Apr", sales: 73, revenue: 190 },
  { month: "May", sales: 209, revenue: 130 },
  { month: "Jun", sales: 214, revenue: 140 },
]

const chartConfig = {
  sales: {
    label: "Penjualan",
    color: "hsl(var(--chart-1))",
  },
  revenue: {
    label: "Pendapatan",
    color: "hsl(var(--chart-2))",
  },
} satisfies import("@/components/ui/chart").ChartConfig

export default function SupervisorDashboardPage() {
  const totalRevenue = salesData.reduce((acc, product) => acc + product.price * product.sales, 0);
  const averageProgress = installationData.reduce((acc, inst) => acc + inst.progress, 0) / installationData.length;

  return (
    <div className="flex flex-col gap-6">
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Pendapatan
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp{totalRevenue.toLocaleString('id-ID')}</div>
            <p className="text-xs text-muted-foreground">
              +20.1% dari bulan lalu
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Penjualan
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{salesData.reduce((acc, p) => acc + p.sales, 0)}</div>
            <p className="text-xs text-muted-foreground">
              +180.1% dari bulan lalu
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Progres Pemasangan</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageProgress.toFixed(0)}%</div>
            <p className="text-xs text-muted-foreground">
              Rata-rata progres semua teknisi
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Teknisi Aktif
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{installationData.length}</div>
            <p className="text-xs text-muted-foreground">
              Total teknisi yang bekerja
            </p>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Grafik Penjualan & Pendapatan</CardTitle>
          <CardDescription>Ringkasan penjualan dan pendapatan selama 6 bulan terakhir.</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis />
                <Tooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Legend />
                <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
                <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
              </BarChart>
            </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-primary" /> Progres Teknisi
            </CardTitle>
            <CardDescription>Lacak progres pemasangan yang sedang dikerjakan oleh teknisi.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Teknisi</TableHead>
                  <TableHead>Tugas</TableHead>
                  <TableHead>Tgl & Waktu Progres</TableHead>
                  <TableHead className="w-[30%]">Progres</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {installationData.map((inst) => (
                  <TableRow key={inst.id}>
                    <TableCell className="font-medium">{inst.technician}</TableCell>
                    <TableCell>{inst.name}</TableCell>
                    <TableCell>
                      <div>{new Date(inst.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric'})}</div>
                      <div className="text-muted-foreground text-xs">{inst.time}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={inst.progress} className="h-2" />
                        <span className="text-xs text-muted-foreground">{inst.progress}%</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" /> Laporan Penjualan Admin
            </CardTitle>
            <CardDescription>Ringkasan data penjualan produk yang dikelola oleh tim Admin.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Produk</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Harga</TableHead>
                  <TableHead>Terjual</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salesData.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.orderDate}</TableCell>
                    <TableCell>Rp{product.price.toLocaleString('id-ID')}</TableCell>
                    <TableCell>{product.sales} unit</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
