

"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Pen, Save, Trash2, Calendar, ShoppingCart, DollarSign, PlusCircle, MessageSquare, PackageCheck, ChevronsUpDown, User } from "lucide-react";
import { getSalesData, addSale, updateSale, deleteSale, type Sale, getIncomingStock, type StockItem } from '@/lib/data-provider';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface User {
    username: string;
    jobs: 'CS' | 'Teknisi' | 'Supervisor';
}

export default function SalesPage() {
  const [products, setProducts] = useState<Sale[]>([]);
  const [tempData, setTempData] = useState<Record<number, Partial<Omit<Sale, 'id'>>>>({});
  const [newOrder, setNewOrder] = useState({ name: '', price: '', quantity: '1', note: '', cs: '' });
  const [incomingStock, setIncomingStock] = useState<StockItem[]>([]);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [csUsers, setCsUsers] = useState<User[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    refreshData();
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const filteredCsUsers = allUsers.filter((user: User) => user.jobs === 'CS');
    setCsUsers(filteredCsUsers);
  }, []);

  const refreshData = () => {
    setProducts(getSalesData());
    setIncomingStock(getIncomingStock().filter(item => item.quantity > 0));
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
          quantity: product.quantity,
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
    
    updateSale(id, { ...dataToSave, price: Number(dataToSave.price), quantity: Number(dataToSave.quantity) });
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
  
  const handleStockItemSelect = (itemName: string) => {
    handleNewOrderChange('name', itemName);
    setPopoverOpen(false);
  }

  const handleAddNewOrder = () => {
    if (!newOrder.name || !newOrder.price || !newOrder.quantity || Number(newOrder.quantity) <= 0 || !newOrder.cs) {
      toast({
        variant: "destructive",
        title: "Gagal Menambah",
        description: "Produk, harga, jumlah, dan penjual harus diisi dengan benar.",
      });
      return;
    }
    
    const stockItem = incomingStock.find(item => item.name.toLowerCase() === newOrder.name.toLowerCase());
    if (stockItem && stockItem.quantity < Number(newOrder.quantity)) {
        toast({
            variant: "destructive",
            title: "Stok Tidak Cukup",
            description: `Stok untuk ${newOrder.name} hanya tersisa ${stockItem.quantity}.`,
        });
        return;
    }


    addSale({
      name: newOrder.name,
      price: Number(newOrder.price),
      quantity: Number(newOrder.quantity),
      note: newOrder.note || '-',
      cs: newOrder.cs,
    });

    refreshData();
    setNewOrder({ name: '', price: '', quantity: '1', note: '', cs: '' });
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
                            <TableHead><User className="inline-block h-4 w-4 mr-2" />Penjual</TableHead>
                            <TableHead><Calendar className="inline-block h-4 w-4 mr-2" />Tanggal Pemesanan</TableHead>
                            <TableHead><DollarSign className="inline-block h-4 w-4 mr-2" />Harga (Rp)</TableHead>
                            <TableHead><PackageCheck className="inline-block h-4 w-4 mr-2" />Jumlah</TableHead>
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
                                        <Select
                                          value={tempData[product.id]?.cs || ''}
                                          onValueChange={(value) => handleInputChange(product.id, 'cs', value)}
                                        >
                                          <SelectTrigger className="w-28">
                                            <SelectValue placeholder="Pilih CS" />
                                          </SelectTrigger>
                                          <SelectContent>
                                            {csUsers.map((user) => (
                                              <SelectItem key={user.username} value={user.username}>{user.username}</SelectItem>
                                            ))}
                                          </SelectContent>
                                        </Select>
                                      </TableCell>
                                    <TableCell>
                                      <Input type="date" value={tempData[product.id]?.orderDate || ''} onChange={(e) => handleInputChange(product.id, 'orderDate', e.target.value)} className="w-40" />
                                    </TableCell>
                                    <TableCell>
                                      <Input type="number" value={tempData[product.id]?.price || ''} onChange={(e) => handleInputChange(product.id, 'price', e.target.value)} className="w-32" />
                                    </TableCell>
                                    <TableCell>
                                      <Input type="number" value={tempData[product.id]?.quantity || ''} onChange={(e) => handleInputChange(product.id, 'quantity', e.target.value)} className="w-20" />
                                    </TableCell>
                                    <TableCell>
                                      <Input value={tempData[product.id]?.note || ''} onChange={(e) => handleInputChange(product.id, 'note', e.target.value)} className="w-40" />
                                    </TableCell>
                                  </>
                                ) : (
                                  <>
                                    <TableCell className="font-medium">{product.name}</TableCell>
                                    <TableCell>{product.cs}</TableCell>
                                    <TableCell>{new Date(product.orderDate).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric'})}</TableCell>
                                    <TableCell>{product.price.toLocaleString('id-ID')}</TableCell>
                                    <TableCell>{product.quantity}</TableCell>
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
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-end">
                    <div className="space-y-2 col-span-2">
                        <label className="text-sm font-medium">Produk yg Terjual</label>
                        <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                            <PopoverTrigger asChild>
                                <div className="relative">
                                    <Input
                                        placeholder="Ketik atau pilih produk..."
                                        value={newOrder.name}
                                        onChange={(e) => handleNewOrderChange('name', e.target.value)}
                                        className="pr-10"
                                    />
                                    <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                                        <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
                                    </Button>
                                </div>
                            </PopoverTrigger>
                            <PopoverContent className="p-0 w-[--radix-popover-trigger-width]">
                                <Command>
                                    <CommandInput placeholder="Cari produk di stok..." />
                                    <CommandList>
                                        <CommandEmpty>Produk tidak ditemukan.</CommandEmpty>
                                        <CommandGroup>
                                            {incomingStock.map((item) => (
                                                <CommandItem
                                                    key={item.id}
                                                    value={item.name}
                                                    onSelect={() => handleStockItemSelect(item.name)}
                                                >
                                                    {item.name} (Stok: {item.quantity})
                                                </CommandItem>
                                            ))}
                                        </CommandGroup>
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Pilih Penjual</label>
                        <Select value={newOrder.cs} onValueChange={(value) => handleNewOrderChange('cs', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih CS" />
                            </SelectTrigger>
                            <SelectContent>
                                {csUsers.map((user) => (
                                    <SelectItem key={user.username} value={user.username}>{user.username}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Harga (Rp)</label>
                        <Input type="number" placeholder="Contoh: 150000" value={newOrder.price} onChange={(e) => handleNewOrderChange('price', e.target.value)} />
                    </div>
                     <div className="space-y-2">
                        <label className="text-sm font-medium">Jumlah</label>
                        <Input type="number" placeholder="Jumlah" value={newOrder.quantity} onChange={(e) => handleNewOrderChange('quantity', e.target.value)} min="1" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Catatan</label>
                        <Input placeholder="Catatan (opsional)" value={newOrder.note} onChange={(e) => handleNewOrderChange('note', e.target.value)} />
                    </div>
                    <Button onClick={handleAddNewOrder} className="self-end md:col-start-6">
                        <PlusCircle className="mr-2 h-4 w-4" /> Tambah
                    </Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}



