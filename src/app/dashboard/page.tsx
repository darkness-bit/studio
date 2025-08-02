
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeftRight, Package, Save, Trash2, PlusCircle, Pencil } from 'lucide-react';

const initialIncomingStock = [
  { id: 1, name: 'Produk A', quantity: 50, isEditing: false },
  { id: 2, name: 'Produk B', quantity: 30, isEditing: false },
  { id: 3, name: 'Produk C', quantity: 75, isEditing: false },
];

const initialOutgoingStock = [
  { id: 1, name: 'Produk A', quantity: 10, isEditing: false },
  { id: 2, name: 'Produk D', quantity: 5, isEditing: false },
];

type StockItem = {
    id: number;
    name: string;
    quantity: number;
    isEditing: boolean;
};


export default function StockManagementPage() {
    const [incomingStock, setIncomingStock] = useState<StockItem[]>(initialIncomingStock);
    const [outgoingStock, setOutgoingStock] = useState<StockItem[]>(initialOutgoingStock);
    const [tempQuantity, setTempQuantity] = useState<Record<string, number>>({});
    const { toast } = useToast();

    const handleEdit = (item: StockItem, type: 'incoming' | 'outgoing') => {
        const key = `${type}-${item.id}`;
        if (!item.isEditing) {
            setTempQuantity(prev => ({ ...prev, [key]: item.quantity }));
        }

        const updater = (stock: StockItem[]) => stock.map(s => s.id === item.id ? { ...s, isEditing: !s.isEditing } : { ...s, isEditing: false });

        if (type === 'incoming') {
            setIncomingStock(updater);
            setOutgoingStock(stock => stock.map(s => ({...s, isEditing: false})))
        } else {
            setOutgoingStock(updater);
            setIncomingStock(stock => stock.map(s => ({...s, isEditing: false})))
        }
    };

    const handleQuantityChange = (key: string, value: string) => {
        setTempQuantity(prev => ({ ...prev, [key]: Number(value) }));
    };

    const handleSave = (item: StockItem, type: 'incoming' | 'outgoing') => {
        const key = `${type}-${item.id}`;
        const newQuantity = tempQuantity[key];

        const updater = (stock: StockItem[]) => stock.map(s => s.id === item.id ? { ...s, quantity: newQuantity, isEditing: false } : s);

        if (type === 'incoming') {
            setIncomingStock(updater);
        } else {
            setOutgoingStock(updater);
        }

        toast({
            title: "Stok Diperbarui",
            description: `Jumlah untuk ${item.name} telah disimpan.`,
        });
    };

    const StockTable = ({ type, data }: { type: 'incoming' | 'outgoing', data: StockItem[] }) => (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead><Package className="inline-block h-4 w-4 mr-2" />Nama Produk</TableHead>
                    <TableHead className="w-[150px]">Jumlah</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((item) => {
                    const key = `${type}-${item.id}`;
                    return (
                        <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.name}</TableCell>
                            <TableCell>
                                {item.isEditing ? (
                                    <Input
                                        type="number"
                                        value={tempQuantity[key] || ''}
                                        onChange={(e) => handleQuantityChange(key, e.target.value)}
                                        className="w-24"
                                    />
                                ) : (
                                    item.quantity
                                )}
                            </TableCell>
                            <TableCell className="text-right">
                                {item.isEditing ? (
                                    <Button size="icon" variant="ghost" onClick={() => handleSave(item, type)}>
                                        <Save className="h-4 w-4 text-primary" />
                                    </Button>
                                ) : (
                                    <Button size="icon" variant="ghost" onClick={() => handleEdit(item, type)}>
                                        <Pencil className="h-4 w-4 text-primary" />
                                    </Button>
                                )}
                            </TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    );

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ArrowLeftRight className="h-6 w-6 text-primary" />
                    Manajemen Stok Barang
                </CardTitle>
                <CardDescription>
                    Kelola stok barang yang masuk dan keluar secara manual.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="incoming">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="incoming">Barang Masuk</TabsTrigger>
                        <TabsTrigger value="outgoing">Barang Keluar</TabsTrigger>
                    </TabsList>
                    <TabsContent value="incoming">
                        <Card>
                            <CardHeader>
                                <CardTitle>Daftar Barang Masuk</CardTitle>
                                <CardDescription>Catat semua barang yang masuk ke gudang.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <StockTable type="incoming" data={incomingStock} />
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="outgoing">
                        <Card>
                            <CardHeader>
                                <CardTitle>Daftar Barang Keluar</CardTitle>
                                <CardDescription>Catat semua barang yang keluar dari gudang.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <StockTable type="outgoing" data={outgoingStock} />
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
