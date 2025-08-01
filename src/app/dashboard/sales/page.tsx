"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Pen, Save, Clock } from "lucide-react";

const initialProducts = [
  { id: 1, name: 'Produk A', orderTime: '08:00 - 17:00', price: 150000, isEditing: false },
  { id: 2, name: 'Produk B', orderTime: '09:00 - 18:00', price: 250000, isEditing: false },
  { id: 3, name: 'Produk C', orderTime: '08:30 - 17:30', price: 350000, isEditing: false },
  { id: 4, name: 'Produk D', orderTime: '10:00 - 19:00', price: 450000, isEditing: false },
];

type Product = typeof initialProducts[0];

export default function SalesPage() {
  const [products, setProducts] = useState(initialProducts);
  const [tempPrices, setTempPrices] = useState<Record<number, number>>({});
  const { toast } = useToast();

  const handleEdit = (product: Product) => {
    setProducts(products.map(p => p.id === product.id ? { ...p, isEditing: !p.isEditing } : { ...p, isEditing: false }));
    if (!product.isEditing) {
      setTempPrices({ ...tempPrices, [product.id]: product.price });
    }
  };

  const handlePriceChange = (id: number, value: string) => {
    setTempPrices({ ...tempPrices, [id]: Number(value) });
  };

  const handleSave = (id: number) => {
    setProducts(products.map(p => p.id === id ? { ...p, price: tempPrices[id], isEditing: false } : p));
    toast({
      title: "Success",
      description: `Harga untuk produk ${products.find(p=>p.id === id)?.name} telah diperbarui.`,
    });
  };

  return (
    <div className="flex flex-col gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Manajemen Penjualan Produk</CardTitle>
                <CardDescription>Lihat dan kelola harga serta jam pemesanan produk Anda.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nama Produk</TableHead>
                            <TableHead className="flex items-center gap-2"><Clock className="h-4 w-4" /> Jam Pemesanan</TableHead>
                            <TableHead>Harga (Rp)</TableHead>
                            <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.map((product) => (
                            <TableRow key={product.id}>
                                <TableCell className="font-medium">{product.name}</TableCell>
                                <TableCell>{product.orderTime}</TableCell>
                                <TableCell>
                                    {product.isEditing ? (
                                        <Input
                                            type="number"
                                            value={tempPrices[product.id] || ''}
                                            onChange={(e) => handlePriceChange(product.id, e.target.value)}
                                            className="w-40"
                                        />
                                    ) : (
                                        product.price.toLocaleString('id-ID')
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    {product.isEditing ? (
                                        <Button size="icon" variant="ghost" onClick={() => handleSave(product.id)}>
                                            <Save className="h-4 w-4 text-primary" />
                                        </Button>
                                    ) : (
                                        <Button size="icon" variant="ghost" onClick={() => handleEdit(product)}>
                                            <Pen className="h-4 w-4 text-primary" />
                                        </Button>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
