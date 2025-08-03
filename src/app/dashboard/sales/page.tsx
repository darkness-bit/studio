
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Pen, Save, Trash2, Calendar, ShoppingCart, DollarSign, PlusCircle, MessageSquare } from "lucide-react";
import { getSalesData, addSale, updateSale, deleteSale, type Sale, getIncomingStock, type StockItem } from '@/lib/data-provider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SalesPage() {
  const [products, setProducts] = useState<Sale[]>([]);
  const [stockItems, setStockItems] = useState<StockItem[]>([]);
  const [tempData, setTempData] = useState<Record<number, Partial<Omit<Sale, 'id'>>>>({});
  const [newOrder, setNewOrder] = useState({ name: '', price: '', note: '' });
  const { toast } = useToast();

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setProducts(getSalesData());
    setStockItems(getIncomingStock().filter(item => item.quantity > 0));
  }

  const handleEdit = (product: Sale) => {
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
          cs: product.cs,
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

  const handleInputChange = (id: number, field: keyof Omit<Sale, 'id' | 'isEditing'>, value: string | number) => {
    setTempData(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: value }
    }));
  };

  const handleSave = (id: number) => {
    const dataToSave = tempData[id];
    if (!dataToSave) return;
    
    updateSale(id, { ...dataToSave, price: Number(dataToSave.price) });
    refreshData();
    toast({
      title: "Sukses",
      description: `Data untuk produk ${dataToSave.name} telah diperbarui.`,
    });
    const newTemp = {...tempData};
    delete newTemp[id];
    setTempData(newTemp);
  };
  
  const handleDelete = (id: number) => {
      deleteSale(id);
      refreshData();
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
    if (!newOrder.name || !newOrder.price) {
      toast({
        variant: "destructive",
        title: "Gagal Menambah",
        description: "Produk dan harga tidak boleh kosong.",
      });
      return;
    }
    
    const selectedStockItem = stockItems.find(item => item.name === newOrder.name);
    if (!selectedStockItem || selectedStockItem.quantity <= 0) {
        toast({
            variant: "destructive",
            title: "Stok Habis",
            description: "Produk yang dipilih sudah habis atau tidak tersedia."
        });
        return;
    }

    addSale({
      name: newOrder.name,
      price: Number(newOrder.price),
      note: newOrder.note || '-',
      cs: 'Anna', // Default CS, can be made dynamic
    });

    refreshData();
    setNewOrder({ name: '', price: '', note: '' });
    toast({
      title: "Sukses",
      description: "Pesanan baru telah berhasil ditambahkan dan stok diperbarui.",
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
                <CardTitle className="flex items-center gap-2"><PlusCircle className="h-5 w-5" />INPUT ORDER</CardTitle>
                <CardDescription>Masukkan detail pesanan baru di bawah ini.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Produk yg Terjual</label>
                        <Select value={newOrder.name} onValueChange={(value) => handleNewOrderChange('name', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih dari stok..." />
                            </SelectTrigger>
                            <SelectContent>
                                {stockItems.map(item => (
                                    <SelectItem key={item.id} value={item.name}>
                                        {item.name} (Stok: {item.quantity})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Harga (Rp)</label>
                        <Input type="number" placeholder="Contoh: 150000" value={newOrder.price} onChange={(e) => handleNewOrderChange('price', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Catatan</label>
                        <Input placeholder="Catatan (opsional)" value={newOrder.note} onChange={(e) => handleNewOrderChange('note', e.target.value)} />
                    </div>
                    <Button onClick={handleAddNewOrder} className="self-end">
                        <PlusCircle className="mr-2 h-4 w-4" /> Tambah
                    </Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}

    
