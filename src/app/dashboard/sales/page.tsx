"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Pen, Save, Trash2, Calendar, ShoppingCart, DollarSign, PlusCircle, MessageSquare } from "lucide-react";

const initialProducts = [
  { id: 1, name: 'Produk A', orderDate: '2024-07-25', price: 150000, note: 'Pemasangan mendesak', isEditing: false },
  { id: 2, name: 'Produk B', orderDate: '2024-07-26', price: 250000, note: '-', isEditing: false },
  { id: 3, name: 'Produk C', orderDate: '2024-07-26', price: 350000, note: 'Customer prioritas', isEditing: false },
  { id: 4, name: 'Produk D', orderDate: '2024-07-27', price: 450000, note: '-', isEditing: false },
];

type Product = typeof initialProducts[0];

export default function SalesPage() {
  const [products, setProducts] = useState(initialProducts);
  const [tempData, setTempData] = useState<Record<number, Partial<Omit<Product, 'id'>>>>({});
  const [newOrder, setNewOrder] = useState({ name: '', orderDate: '', price: '', note: '' });
  const { toast } = useToast();

  const handleEdit = (product: Product) => {
    const isEditing = !product.isEditing;
    setProducts(products.map(p => p.id === product.id ? { ...p, isEditing } : { ...p, isEditing: false }));

    if (isEditing) {
      setTempData(prev => ({
        ...prev,
        [product.id]: {
          name: product.name,
          orderDate: product.orderDate,
          price: product.price,
          note: product.note,
        }
      }));
    } else {
      setTempData(prev => {
        const newState = { ...prev };
        delete newState[product.id];
        return newState;
      });
    }
  };

  const handleInputChange = (id: number, field: keyof Omit<Product, 'id' | 'isEditing'>, value: string | number) => {
    setTempData(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: value }
    }));
  };

  const handleSave = (id: number) => {
    const dataToSave = tempData[id];
    if (!dataToSave) return;
    
    setProducts(products.map(p => p.id === id ? { ...p, ...dataToSave, price: Number(dataToSave.price), isEditing: false } : p));
    toast({
      title: "Sukses",
      description: `Data untuk produk ${dataToSave.name} telah diperbarui.`,
    });
    const newTemp = {...tempData};
    delete newTemp[id];
    setTempData(newTemp);
  };
  
  const handleDelete = (id: number) => {
      setProducts(products.filter(p => p.id !== id));
      toast({
        title: "Pesanan Dihapus",
        description: "Data pesanan telah berhasil dihapus.",
        variant: "destructive"
      });
  }

  const handleNewOrderChange = (field: keyof typeof newOrder, value: string) => {
    setNewOrder(prev => ({ ...prev, [field]: value }));
  };

  const handleAddNewOrder = () => {
    if (!newOrder.name || !newOrder.orderDate || !newOrder.price) {
      toast({
        variant: "destructive",
        title: "Gagal Menambah",
        description: "Produk, tanggal, dan harga tidak boleh kosong.",
      });
      return;
    }
    const newProduct: Product = {
      id: Date.now(),
      name: newOrder.name,
      orderDate: newOrder.orderDate,
      price: Number(newOrder.price),
      note: newOrder.note || '-',
      isEditing: false
    };
    setProducts(prev => [...prev, newProduct]);
    setNewOrder({ name: '', orderDate: '', price: '', note: '' });
    toast({
      title: "Sukses",
      description: "Pesanan baru telah berhasil ditambahkan.",
    });
  };

  return (
    <div className="flex flex-col gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Manajemen Penjualan Produk</CardTitle>
                <CardDescription>Kelola data penjualan, harga, dan catatan untuk setiap produk.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead><ShoppingCart className="inline-block h-4 w-4 mr-2" />Produk yg Terjual</TableHead>
                            <TableHead><Calendar className="inline-block h-4 w-4 mr-2" />Tanggal Pemesanan</TableHead>
                            <TableHead><DollarSign className="inline-block h-4 w-4 mr-2" />Harga (Rp)</TableHead>
                            <TableHead><MessageSquare className="inline-block h-4 w-4 mr-2" />Catatan</TableHead>
                            <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.map((product) => (
                            <TableRow key={product.id}>
                                {product.isEditing ? (
                                  <>
                                    <TableCell>
                                      <Input value={tempData[product.id]?.name || ''} onChange={(e) => handleInputChange(product.id, 'name', e.target.value)} className="w-32" />
                                    </TableCell>
                                    <TableCell>
                                      <Input type="date" value={tempData[product.id]?.orderDate || ''} onChange={(e) => handleInputChange(product.id, 'orderDate', e.target.value)} className="w-40" />
                                    </TableCell>
                                    <TableCell>
                                      <Input type="number" value={tempData[product.id]?.price || ''} onChange={(e) => handleInputChange(product.id, 'price', e.target.value)} className="w-32" />
                                    </TableCell>
                                    <TableCell>
                                      <Input value={tempData[product.id]?.note || ''} onChange={(e) => handleInputChange(product.id, 'note', e.target.value)} className="w-40" />
                                    </TableCell>
                                  </>
                                ) : (
                                  <>
                                    <TableCell className="font-medium">{product.name}</TableCell>
                                    <TableCell>{product.orderDate}</TableCell>
                                    <TableCell>{product.price.toLocaleString('id-ID')}</TableCell>
                                    <TableCell>{product.note}</TableCell>
                                  </>
                                )}
                                <TableCell className="text-right space-x-2">
                                    {product.isEditing ? (
                                        <Button size="icon" variant="ghost" onClick={() => handleSave(product.id)}>
                                            <Save className="h-4 w-4 text-primary" />
                                        </Button>
                                    ) : (
                                        <Button size="icon" variant="ghost" onClick={() => handleEdit(product)}>
                                            <Pen className="h-4 w-4 text-primary" />
                                        </Button>
                                    )}
                                    <Button size="icon" variant="ghost" onClick={() => handleDelete(product.id)}>
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><PlusCircle className="h-5 w-5" />Tambah Orderan Baru</CardTitle>
                <CardDescription>Masukkan detail pesanan baru di bawah ini.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Produk yg Terjual</label>
                        <Input placeholder="Nama Produk" value={newOrder.name} onChange={(e) => handleNewOrderChange('name', e.target.value)} />
                    </div>
                     <div className="space-y-2">
                        <label className="text-sm font-medium">Tanggal Pemesanan</label>
                        <Input type="date" value={newOrder.orderDate} onChange={(e) => handleNewOrderChange('orderDate', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Harga (Rp)</label>
                        <Input type="number" placeholder="Contoh: 150000" value={newOrder.price} onChange={(e) => handleNewOrderChange('price', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Catatan</label>
                        <Input placeholder="Catatan (opsional)" value={newOrder.note} onChange={(e) => handleNewOrderChange('note', e.target.value)} />
                    </div>
                    <Button onClick={handleAddNewOrder}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Tambah
                    </Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}

    