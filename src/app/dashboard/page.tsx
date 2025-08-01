
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Package, DollarSign, Percent, Clock } from 'lucide-react';

// Data tiruan untuk penjualan
const salesData = [
  { id: 1, name: 'Produk A', price: 150000 },
  { id: 2, name: 'Produk B', price: 250000 },
  { id: 3, name: 'Produk C', price: 350000 },
];

// Data tiruan untuk progres pemasangan
const installationData = [
  { id: 1, name: 'Pemasangan Produk A', progress: 20 },
  { id: 2, name: 'Pemasangan Produk B', progress: 50 },
  { id: 3, name: 'Pemasangan Produk D', progress: 90 },
];

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-8">
             <Card className="text-center shadow-lg">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold text-primary">
                        Selamat datang di private admin
                    </CardTitle>
                    <CardDescription className="text-lg">
                        You have successfully logged in. This is your private dashboard.
                    </CardDescription>
                </CardHeader>
            </Card>

            {/* Bagian Penjualan Admin */}
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <DollarSign className="h-6 w-6 text-primary" />
                        Ringkasan Penjualan
                    </CardTitle>
                    <CardDescription>Data penjualan terbaru dari halaman admin.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead><Package className="inline-block h-4 w-4 mr-2" />Nama Produk</TableHead>
                                <TableHead className="text-right">Harga (Rp)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {salesData.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">{product.name}</TableCell>
                                    <TableCell className="text-right">{product.price.toLocaleString('id-ID')}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Bagian Progres Lapangan */}
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Clock className="h-6 w-6 text-primary" />
                        Ringkasan Progres Pemasangan
                    </CardTitle>
                    <CardDescription>Progres pemasangan terbaru dari tim lapangan.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead><Package className="inline-block h-4 w-4 mr-2" />Nama Pemasangan</TableHead>
                                <TableHead className="w-[50%]"><Percent className="inline-block h-4 w-4 mr-2" />Progres</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {installationData.map((installation) => (
                                <TableRow key={installation.id}>
                                    <TableCell className="font-medium">{installation.name}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-4">
                                            <Progress value={installation.progress} className="w-full" />
                                            <span className="font-semibold w-12 text-right">{installation.progress}%</span>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
