

"use client";

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeftRight, Package, Save, Trash2, PlusCircle, Pencil, Archive, ChevronsUpDown } from 'lucide-react';
import { getIncomingStock, getOutgoingStock, addStockItem, updateStockItem, deleteStockItem, StockItem } from '@/lib/data-provider';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";


type NewStockItem = {
    name: string;
    quantity: string;
}

type TotalStockItem = {
    name: string;
    totalQuantity: number;
}


export default function StockManagementPage() {
    const searchParams = useSearchParams();
    const role = searchParams.get('role');
    const isReadOnly = role === 'technician';

    const [incomingStock, setIncomingStock] = useState<StockItem[]>([]);
    const [outgoingStock, setOutgoingStock] = useState<StockItem[]>([]);
    const [totalStock, setTotalStock] = useState<TotalStockItem[]>([]);
    const [tempData, setTempData] = useState<Record<string, Partial<StockItem>>>({});
    const [newIncomingItem, setNewIncomingItem] = useState<NewStockItem>({ name: '', quantity: '' });
    const [newOutgoingItem, setNewOutgoingItem] = useState<NewStockItem>({ name: '', quantity: '' });
    const [popoverOpen, setPopoverOpen] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        refreshData();
    }, [])

    useEffect(() => {
        calculateTotalStock();
    }, [incomingStock, outgoingStock]);


    const refreshData = () => {
        setIncomingStock(getIncomingStock());
        setOutgoingStock(getOutgoingStock());
    }

    const calculateTotalStock = () => {
        const stockMap = new Map<string, number>();

        incomingStock.forEach(item => {
            const name = item.name.toLowerCase();
            stockMap.set(name, (stockMap.get(name) || 0) + item.quantity);
        });

        outgoingStock.forEach(item => {
            const name = item.name.toLowerCase();
            stockMap.set(name, (stockMap.get(name) || 0) - item.quantity);
        });

        const totals: TotalStockItem[] = Array.from(stockMap.entries()).map(([name, totalQuantity]) => ({
             name: incomingStock.find(i => i.name.toLowerCase() === name)?.name || outgoingStock.find(o => o.name.toLowerCase() === name)?.name || name,
             totalQuantity
        }));
        
        setTotalStock(totals);
    };

    const handleEditToggle = (item: StockItem, type: 'incoming' | 'outgoing') => {
        const isEditing = !item.isEditing;
        const updater = (stockList: StockItem[]) => stockList.map(s => 
            s.id === item.id ? { ...s, isEditing } : { ...s, isEditing: false }
        );
        
        if (type === 'incoming') {
            setIncomingStock(updater);
            setOutgoingStock(s => s.map(i => ({...i, isEditing: false})));
        } else {
            setOutgoingStock(updater);
            setIncomingStock(s => s.map(i => ({...i, isEditing: false})));
        }

        if (isEditing) {
            setTempData(prev => ({ ...prev, [`${type}-${item.id}`]: { ...item } }));
        } else {
            setTempData(prev => {
                const newState = {...prev};
                delete newState[`${type}-${item.id}`];
                return newState;
            })
        }
    };

    const handleInputChange = (id: number, type: 'incoming' | 'outgoing', field: keyof StockItem, value: string | number) => {
        setTempData(prev => ({ 
          ...prev, 
          [`${type}-${id}`]: { ...prev[`${type}-${id}`], [field]: value } 
        }));
    };

    const handleSave = (id: number, type: 'incoming' | 'outgoing') => {
        const itemData = tempData[`${type}-${id}`];
        if (!itemData) return;

        updateStockItem(type, id, { ...itemData, quantity: Number(itemData.quantity) });
        
        toast({
            title: "Stok Diperbarui",
            description: `Data untuk ${itemData.name} telah disimpan.`,
        });
        const newTemp = {...tempData};
        delete newTemp[`${type}-${id}`];
        setTempData(newTemp);
        refreshData();
    };

    const handleDelete = (id: number, type: 'incoming' | 'outgoing') => {
        const item = (type === 'incoming' ? incomingStock : outgoingStock).find(s => s.id === id);
        deleteStockItem(type, id);
        
        toast({
            variant: "destructive",
            title: "Item Dihapus",
            description: `Item ${item?.name} telah dihapus dari daftar.`,
        });
        refreshData();
    };

    const handleNewItemChange = (type: 'incoming' | 'outgoing', field: keyof NewStockItem, value: string) => {
        const setter = type === 'incoming' ? setNewIncomingItem : setNewOutgoingItem;
        setter(prev => ({...prev, [field]: value}));
    };

     const handleStockItemSelect = (itemName: string) => {
        handleNewItemChange('outgoing', 'name', itemName);
        setPopoverOpen(false);
    }

    const handleAddNewItem = (type: 'incoming' | 'outgoing') => {
        const newItem = type === 'incoming' ? newIncomingItem : newOutgoingItem;
        const formSetter = type === 'incoming' ? setNewIncomingItem : setNewOutgoingItem;

        if (!newItem.name || !newItem.quantity || Number(newItem.quantity) <= 0) {
            toast({ variant: "destructive", title: "Gagal", description: "Nama produk dan jumlah harus diisi dengan benar." });
            return;
        }

        const newStockItem = {
            name: newItem.name,
            quantity: Number(newItem.quantity),
        };

        if (type === 'outgoing') {
            const totalStockMap: Map<string, number> = new Map();
            getIncomingStock().forEach(item => {
                const name = item.name.toLowerCase();
                totalStockMap.set(name, (totalStockMap.get(name) || 0) + item.quantity);
            });
            getOutgoingStock().forEach(item => {
                const name = item.name.toLowerCase();
                totalStockMap.set(name, (totalStockMap.get(name) || 0) - item.quantity);
            });
            
            const currentStock = totalStockMap.get(newItem.name.toLowerCase()) || 0;

            if (currentStock < newStockItem.quantity) {
                 toast({ variant: "destructive", title: "Stok Tidak Cukup", description: `Stok untuk ${newItem.name} hanya tersisa ${currentStock}.` });
                 return;
            }
        }
        
        addStockItem(type, newStockItem);

        formSetter({ name: '', quantity: '' });
        toast({ title: "Sukses", description: `Barang ${type === 'incoming' ? 'masuk' : 'keluar'} baru telah ditambahkan.` });
        refreshData();
    }

    const StockTable = ({ type, data }: { type: 'incoming' | 'outgoing', data: StockItem[] }) => (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead><Package className="inline-block h-4 w-4 mr-2" />Nama Produk</TableHead>
                    <TableHead className="w-[150px]">Jumlah</TableHead>
                    {!isReadOnly && <TableHead className="text-right">Aksi</TableHead>}
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((item) => {
                    const key = `${type}-${item.id}`;
                    return (
                        <TableRow key={item.id}>
                           <TableCell className="font-medium">
                                {item.isEditing && !isReadOnly ? (
                                    <Input
                                        value={tempData[key]?.name || ''}
                                        onChange={(e) => handleInputChange(item.id, type, 'name', e.target.value)}
                                        className="w-40"
                                    />
                                ) : (
                                    item.name
                                )}
                            </TableCell>
                            <TableCell>
                                {item.isEditing && !isReadOnly ? (
                                    <Input
                                        type="number"
                                        value={tempData[key]?.quantity || ''}
                                        onChange={(e) => handleInputChange(item.id, type, 'quantity', e.target.value)}
                                        className="w-24"
                                    />
                                ) : (
                                    item.quantity
                                )}
                            </TableCell>
                            {!isReadOnly && (
                                <TableCell className="text-right space-x-1">
                                    {item.isEditing ? (
                                        <Button size="icon" variant="ghost" onClick={() => handleSave(item.id, type)}>
                                            <Save className="h-4 w-4 text-primary" />
                                        </Button>
                                    ) : (
                                        <Button size="icon" variant="ghost" onClick={() => handleEditToggle(item, type)}>
                                            <Pencil className="h-4 w-4 text-primary" />
                                        </Button>
                                    )}
                                    <Button size="icon" variant="ghost" onClick={() => handleDelete(item.id, type)}>
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                </TableCell>
                            )}
                        </TableRow>
                    );
                })}
                 {data.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={isReadOnly ? 2 : 3} className="text-center text-muted-foreground py-8">
                            Tidak ada data.
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    );

    const AddItemForm = ({ type, itemState, onItemChange }: { type: 'incoming' | 'outgoing', itemState: NewStockItem, onItemChange: (field: keyof NewStockItem, value: string) => void }) => {
        if(isReadOnly) return null;

        const title = type === 'incoming' ? 'Tambah Barang Masuk' : 'Tambah Barang Keluar';

        return (
            <Card className="mt-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><PlusCircle className="h-5 w-5" />{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                         <div className="space-y-2">
                            <label className="text-sm font-medium">Nama Produk</label>
                            {type === 'outgoing' ? (
                                 <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                                    <PopoverTrigger asChild>
                                        <div className="relative">
                                            <Input
                                                placeholder="Ketik atau pilih produk..."
                                                value={itemState.name}
                                                onChange={(e) => onItemChange('name', e.target.value)}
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
                                                    {totalStock.filter(i => i.totalQuantity > 0).map((item) => (
                                                        <CommandItem
                                                            key={item.name}
                                                            value={item.name}
                                                            onSelect={(currentValue) => {
                                                                onItemChange('name', currentValue === item.name ? "" : currentValue)
                                                                setPopoverOpen(false)
                                                            }}
                                                        >
                                                            {item.name} (Stok: {item.totalQuantity})
                                                        </CommandItem>
                                                    ))}
                                                </CommandGroup>
                                            </CommandList>
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                            ) : (
                                <Input placeholder="Nama Produk" value={itemState.name} onChange={(e) => onItemChange('name', e.target.value)} />
                            )}
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Jumlah</label>
                            <Input type="number" placeholder="Jumlah" value={itemState.quantity} onChange={(e) => onItemChange('quantity', e.target.value)} />
                        </div>
                        <Button onClick={() => handleAddNewItem(type)} className="self-end">
                            <PlusCircle className="mr-2 h-4 w-4" /> Tambah
                        </Button>
                    </div>
                </CardContent>
            </Card>
        )
    }

    const TotalStockTable = ({ data }: { data: TotalStockItem[] }) => (
         <Table>
            <TableHeader>
                <TableRow>
                    <TableHead><Package className="inline-block h-4 w-4 mr-2" />Nama Produk</TableHead>
                    <TableHead className="w-[150px] text-right">Sisa Stok</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                 {data.map((item, index) => (
                    <TableRow key={index}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell className="text-right font-semibold">{item.totalQuantity}</TableCell>
                    </TableRow>
                ))}
                 {data.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={2} className="text-center text-muted-foreground py-8">
                            Tidak ada data stok.
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    )


    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ArrowLeftRight className="h-6 w-6 text-primary" />
                    Manajemen Stok Barang
                </CardTitle>
                <CardDescription>
                    {isReadOnly 
                        ? "Lihat total stok barang yang tersedia di gudang."
                        : "Kelola stok barang yang masuk dan keluar secara manual."
                    }
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isReadOnly ? (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Archive className="h-5 w-5"/>Total Stok Saat Ini</CardTitle>
                            <CardDescription>Ringkasan sisa stok dari semua barang di gudang.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TotalStockTable data={totalStock} />
                        </CardContent>
                    </Card>
                ) : (
                    <Tabs defaultValue="incoming">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="incoming">Barang Masuk</TabsTrigger>
                            <TabsTrigger value="outgoing">Barang Keluar</TabsTrigger>
                            <TabsTrigger value="total">Total Barang</TabsTrigger>
                        </TabsList>
                        <TabsContent value="incoming">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Daftar Barang Masuk</CardTitle>
                                    <CardDescription>Catat semua barang yang masuk ke gudang.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <StockTable type="incoming" data={incomingStock} />
                                    <AddItemForm 
                                        type="incoming" 
                                        itemState={newIncomingItem} 
                                        onItemChange={(field, value) => handleNewItemChange('incoming', field, value)} 
                                    />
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
                                    <AddItemForm 
                                        type="outgoing"
                                        itemState={newOutgoingItem}
                                        onItemChange={(field, value) => handleNewItemChange('outgoing', field, value)}
                                    />
                                </CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="total">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><Archive className="h-5 w-5"/>Total Stok Saat Ini</CardTitle>
                                    <CardDescription>Ringkasan sisa stok dari semua barang di gudang.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <TotalStockTable data={totalStock} />
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                )}
            </CardContent>
        </Card>
    );
}
