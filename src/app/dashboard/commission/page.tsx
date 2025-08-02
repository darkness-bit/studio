
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BadgePercent, User, Wrench, PlusCircle, Save, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Initial mock data
const initialSalesData = [
  { id: 1, name: 'Produk A', price: 150000, cs: 'Anna', note: 'Pemasangan mendesak', orderDate: '2024-07-25', isEditing: false },
  { id: 2, name: 'Produk B', price: 250000, cs: 'Anna', note: '-', orderDate: '2024-07-26', isEditing: false },
  { id: 3, name: 'Produk C', price: 350000, cs: 'Benny', note: 'Customer prioritas', orderDate: '2024-07-26', isEditing: false },
  { id: 4, name: 'Produk D', price: 450000, cs: 'Benny', note: '-', orderDate: '2024-07-27', isEditing: false },
];

const initialInstallationData = [
  { id: 1, location: 'Gedung A, Lt. 5', technician: 'Budi', helper: 'Joko', serviceFee: 200000, isEditing: false },
  { id: 2, location: 'Ruko B, Area Kasir', technician: 'Andi', helper: 'Joko', serviceFee: 150000, isEditing: false },
  { id: 3, location: 'Perumahan C, Blok-12', technician: 'Siti', helper: 'Rina', serviceFee: 300000, isEditing: false },
  { id: 4, location: 'Gudang D, Pintu Masuk', technician: 'Eka', helper: 'Rina', serviceFee: 250000, isEditing: false },
];

type Sale = typeof initialSalesData[0];
type Installation = typeof initialInstallationData[0];

export default function CommissionPage() {
    const [salesData, setSalesData] = useState(initialSalesData);
    const [installationData, setInstallationData] = useState(initialInstallationData);
    
    const [tempSaleData, setTempSaleData] = useState<Record<number, Partial<Sale>>>({});
    const [tempInstallationData, setTempInstallationData] = useState<Record<number, Partial<Installation>>>({});
    
    const [newSale, setNewSale] = useState({ name: '', price: '', cs: '', note: '' });
    const [newInstallation, setNewInstallation] = useState({ location: '', technician: '', helper: '', serviceFee: '' });

    const { toast } = useToast();

    // --- CRUD Handlers for Sales ---
    const createCrudHandlers = (type: 'sale' | 'installation') => {
        const isSale = type === 'sale';
        const data = isSale ? salesData : installationData;
        const setData = isSale ? setSalesData : setInstallationData;
        const temp = isSale ? tempSaleData : tempInstallationData;
        const setTemp = isSale ? setTempSaleData : setTempInstallationData;

        const handleEditToggle = (item: Sale | Installation) => {
            const isEditing = !item.isEditing;
            // @ts-ignore
            setData(d => d.map(i => i.id === item.id ? { ...i, isEditing } : { ...i, isEditing: false }));

            if (isEditing) {
                // @ts-ignore
                setTemp(prev => ({ ...prev, [item.id]: { ...item } }));
            } else {
                // @ts-ignore
                setTemp(prev => {
                    const newState = { ...prev };
                    delete newState[item.id];
                    return newState;
                });
            }
        };

        const handleInputChange = (id: number, field: keyof Sale | keyof Installation, value: string | number) => {
            // @ts-ignore
            setTemp(prev => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
        };

        const handleSave = (id: number) => {
            // @ts-ignore
            const dataToSave = temp[id];
            if (!dataToSave) return;
            // @ts-ignore
            setData(d => d.map(p => p.id === id ? { ...p, ...dataToSave, price: Number(dataToSave.price || 0), serviceFee: Number(dataToSave.serviceFee || 0), isEditing: false } : p));
            toast({ title: "Sukses", description: `Data telah diperbarui.` });
            // @ts-ignore
            setTemp(prev => { const ns = {...prev}; delete ns[id]; return ns; });
        };

        const handleDelete = (id: number) => {
            // @ts-ignore
            setData(d => d.filter(p => p.id !== id));
            toast({ title: "Data Dihapus", description: "Data telah berhasil dihapus.", variant: "destructive" });
        };
        
        return { handleEditToggle, handleInputChange, handleSave, handleDelete };
    };
    
    const salesHandlers = createCrudHandlers('sale');
    const installationHandlers = createCrudHandlers('installation');

    const handleAddNewSale = () => {
        if (!newSale.name || !newSale.price || !newSale.cs) {
            toast({ variant: "destructive", title: "Gagal", description: "Produk, harga, dan nama CS harus diisi." });
            return;
        }
        const newEntry: Sale = {
            id: Date.now(),
            name: newSale.name,
            price: Number(newSale.price),
            cs: newSale.cs,
            note: newSale.note || '-',
            orderDate: new Date().toISOString().split('T')[0],
            isEditing: false
        };
        setSalesData(prev => [...prev, newEntry]);
        setNewSale({ name: '', price: '', cs: '', note: '' });
        toast({ title: "Sukses", description: "Data penjualan baru ditambahkan." });
    };

    const handleAddNewInstallation = () => {
        if (!newInstallation.location || !newInstallation.technician || !newInstallation.helper || !newInstallation.serviceFee) {
            toast({ variant: "destructive", title: "Gagal", description: "Semua kolom harus diisi." });
            return;
        }
        const newEntry: Installation = {
            id: Date.now(),
            location: newInstallation.location,
            technician: newInstallation.technician,
            helper: newInstallation.helper,
            serviceFee: Number(newInstallation.serviceFee),
            isEditing: false
        };
        setInstallationData(prev => [...prev, newEntry]);
        setNewInstallation({ location: '', technician: '', helper: '', serviceFee: '' });
        toast({ title: "Sukses", description: "Data pemasangan baru ditambahkan." });
    };
    

    // --- Commission Calculation ---
    const { aggregatedCs, aggregatedTechnicians, aggregatedHelpers, totalCsCommission, totalTechnicianCommission, totalHelperCommission } = useMemo(() => {
        const calculateCommission = (principal: number, rate: number) => principal * rate;
        
        const csCommissions = salesData.map(sale => ({
            ...sale,
            commission: calculateCommission(sale.price, 0.01)
        }));

        const technicianCommissions = installationData.map(inst => ({
            ...inst,
            commission: calculateCommission(inst.serviceFee, 0.03)
        }));

        const helperCommissions = installationData.map(inst => ({
            ...inst,
            commission: calculateCommission(inst.serviceFee, 0.02)
        }));

        const aggregateCommission = (data: any[], personKey: string) => {
            const aggregation: Record<string, { totalCommission: number; count: number, totalPrincipal: number }> = {};
            data.forEach(item => {
                const person = item[personKey];
                const principal = item.price || item.serviceFee || 0;
                if (!aggregation[person]) {
                    aggregation[person] = { totalCommission: 0, count: 0, totalPrincipal: 0 };
                }
                aggregation[person].totalCommission += item.commission;
                aggregation[person].count += 1;
                aggregation[person].totalPrincipal += principal;
            });
            return Object.entries(aggregation).map(([person, data]) => ({ person, ...data }));
        };

        const totalCommission = (data: any[]) => data.reduce((sum, item) => sum + item.totalCommission, 0);

        const aggregatedCsData = aggregateCommission(csCommissions, 'cs');
        const aggregatedTechniciansData = aggregateCommission(technicianCommissions, 'technician');
        const aggregatedHelpersData = aggregateCommission(helperCommissions, 'helper');

        return {
            aggregatedCs: aggregatedCsData,
            aggregatedTechnicians: aggregatedTechniciansData,
            aggregatedHelpers: aggregatedHelpersData,
            totalCsCommission: totalCommission(aggregatedCsData),
            totalTechnicianCommission: totalCommission(aggregatedTechniciansData),
            totalHelperCommission: totalCommission(aggregatedHelpersData),
        };
    }, [salesData, installationData]);


    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <BadgePercent className="h-8 w-8 text-primary" />
                        <div>
                            <CardTitle>Manajemen & Laporan Komisi</CardTitle>
                            <CardDescription>Kelola data penjualan/pemasangan dan lihat laporan komisi.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="sales">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="sales">Data Penjualan (CS)</TabsTrigger>
                            <TabsTrigger value="installations">Data Pemasangan (Teknisi & Helper)</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="sales" className="mt-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Daftar Penjualan</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Produk</TableHead>
                                                    <TableHead>Harga</TableHead>
                                                    <TableHead>Nama CS</TableHead>
                                                    <TableHead>Catatan</TableHead>
                                                    <TableHead className="text-right">Aksi</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {salesData.map((sale) => (
                                                    <TableRow key={sale.id}>
                                                        {sale.isEditing ? (
                                                            <>
                                                                <TableCell><Input value={tempSaleData[sale.id]?.name ?? sale.name} onChange={e => salesHandlers.handleInputChange(sale.id, 'name', e.target.value)} /></TableCell>
                                                                <TableCell><Input type="number" value={tempSaleData[sale.id]?.price ?? sale.price} onChange={e => salesHandlers.handleInputChange(sale.id, 'price', e.target.value)} /></TableCell>
                                                                <TableCell><Input value={tempSaleData[sale.id]?.cs ?? sale.cs} onChange={e => salesHandlers.handleInputChange(sale.id, 'cs', e.target.value)} /></TableCell>
                                                                <TableCell><Input value={tempSaleData[sale.id]?.note ?? sale.note} onChange={e => salesHandlers.handleInputChange(sale.id, 'note', e.target.value)} /></TableCell>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <TableCell>{sale.name}</TableCell>
                                                                <TableCell>Rp{sale.price.toLocaleString('id-ID')}</TableCell>
                                                                <TableCell>{sale.cs}</TableCell>
                                                                <TableCell>{sale.note}</TableCell>
                                                            </>
                                                        )}
                                                        <TableCell className="text-right space-x-1">
                                                            <Button size="icon" variant="ghost" onClick={() => sale.isEditing ? salesHandlers.handleSave(sale.id) : salesHandlers.handleEditToggle(sale)}>
                                                                {sale.isEditing ? <Save className="h-4 w-4 text-primary" /> : <Pencil className="h-4 w-4 text-primary" />}
                                                            </Button>
                                                            <Button size="icon" variant="ghost" onClick={() => salesHandlers.handleDelete(sale.id)}>
                                                                <Trash2 className="h-4 w-4 text-destructive" />
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                    <div className="mt-6 border-t pt-6">
                                        <h3 className="font-semibold mb-2">Tambah Data Penjualan Baru</h3>
                                         <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                                            <Input placeholder="Nama Produk" value={newSale.name} onChange={(e) => setNewSale(p => ({...p, name: e.target.value}))} />
                                            <Input placeholder="Harga" type="number" value={newSale.price} onChange={(e) => setNewSale(p => ({...p, price: e.target.value}))} />
                                            <Input placeholder="Nama CS" value={newSale.cs} onChange={(e) => setNewSale(p => ({...p, cs: e.target.value}))} />
                                            <Input placeholder="Catatan" value={newSale.note} onChange={(e) => setNewSale(p => ({...p, note: e.target.value}))} />
                                            <Button onClick={handleAddNewSale}><PlusCircle className="mr-2 h-4 w-4" /> Tambah</Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="installations" className="mt-4">
                             <Card>
                                <CardHeader>
                                    <CardTitle>Daftar Pemasangan</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Lokasi</TableHead>
                                                    <TableHead>Teknisi</TableHead>
                                                    <TableHead>Helper</TableHead>
                                                    <TableHead>Biaya Jasa</TableHead>
                                                    <TableHead className="text-right">Aksi</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {installationData.map((inst) => (
                                                    <TableRow key={inst.id}>
                                                        {inst.isEditing ? (
                                                             <>
                                                                <TableCell><Input value={tempInstallationData[inst.id]?.location ?? inst.location} onChange={e => installationHandlers.handleInputChange(inst.id, 'location', e.target.value)} /></TableCell>
                                                                <TableCell><Input value={tempInstallationData[inst.id]?.technician ?? inst.technician} onChange={e => installationHandlers.handleInputChange(inst.id, 'technician', e.target.value)} /></TableCell>
                                                                <TableCell><Input value={tempInstallationData[inst.id]?.helper ?? inst.helper} onChange={e => installationHandlers.handleInputChange(inst.id, 'helper', e.target.value)} /></TableCell>
                                                                <TableCell><Input type="number" value={tempInstallationData[inst.id]?.serviceFee ?? inst.serviceFee} onChange={e => installationHandlers.handleInputChange(inst.id, 'serviceFee', e.target.value)} /></TableCell>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <TableCell>{inst.location}</TableCell>
                                                                <TableCell>{inst.technician}</TableCell>
                                                                <TableCell>{inst.helper}</TableCell>
                                                                <TableCell>Rp{inst.serviceFee.toLocaleString('id-ID')}</TableCell>
                                                            </>
                                                        )}
                                                         <TableCell className="text-right space-x-1">
                                                            <Button size="icon" variant="ghost" onClick={() => inst.isEditing ? installationHandlers.handleSave(inst.id) : installationHandlers.handleEditToggle(inst)}>
                                                                {inst.isEditing ? <Save className="h-4 w-4 text-primary" /> : <Pencil className="h-4 w-4 text-primary" />}
                                                            </Button>
                                                            <Button size="icon" variant="ghost" onClick={() => installationHandlers.handleDelete(inst.id)}>
                                                                <Trash2 className="h-4 w-4 text-destructive" />
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                    <div className="mt-6 border-t pt-6">
                                        <h3 className="font-semibold mb-2">Tambah Data Pemasangan Baru</h3>
                                         <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                                            <Input placeholder="Lokasi" value={newInstallation.location} onChange={(e) => setNewInstallation(p => ({...p, location: e.target.value}))} />
                                            <Input placeholder="Nama Teknisi" value={newInstallation.technician} onChange={(e) => setNewInstallation(p => ({...p, technician: e.target.value}))} />
                                            <Input placeholder="Nama Helper" value={newInstallation.helper} onChange={(e) => setNewInstallation(p => ({...p, helper: e.target.value}))} />
                                            <Input placeholder="Biaya Jasa" type="number" value={newInstallation.serviceFee} onChange={(e) => setNewInstallation(p => ({...p, serviceFee: e.target.value}))} />
                                            <Button onClick={handleAddNewInstallation}><PlusCircle className="mr-2 h-4 w-4" /> Tambah</Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>

            <h2 className="text-2xl font-bold mt-4">Ringkasan Komisi</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <User className="h-5 w-5 text-green-500" /> Komisi CS (1%)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nama CS</TableHead>
                                    <TableHead>Total Transaksi</TableHead>
                                    <TableHead className="text-right">Total Komisi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {aggregatedCs.map(cs => (
                                    <TableRow key={cs.person}>
                                        <TableCell className="font-medium">{cs.person}</TableCell>
                                        <TableCell>{cs.count} Transaksi</TableCell>
                                        <TableCell className="text-right font-semibold">Rp{cs.totalCommission.toLocaleString('id-ID')}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                     <CardFooter className="flex justify-end font-bold text-lg border-t pt-4 mt-4">
                        Total: Rp{totalCsCommission.toLocaleString('id-ID')}
                    </CardFooter>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Wrench className="h-5 w-5 text-blue-500" /> Komisi Teknisi (3%)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nama Teknisi</TableHead>
                                    <TableHead>Total Tugas</TableHead>
                                    <TableHead className="text-right">Total Komisi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {aggregatedTechnicians.map(tech => (
                                    <TableRow key={tech.person}>
                                        <TableCell className="font-medium">{tech.person}</TableCell>
                                        <TableCell>{tech.count} Tugas</TableCell>
                                        <TableCell className="text-right font-semibold">Rp{tech.totalCommission.toLocaleString('id-ID')}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                    <CardFooter className="flex justify-end font-bold text-lg border-t pt-4 mt-4">
                        Total: Rp{totalTechnicianCommission.toLocaleString('id-ID')}
                    </CardFooter>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Wrench className="h-5 w-5 text-orange-500" /> Komisi Helper (2%)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nama Helper</TableHead>
                                    <TableHead>Total Tugas</TableHead>
                                    <TableHead className="text-right">Total Komisi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {aggregatedHelpers.map(helper => (
                                    <TableRow key={helper.person}>
                                        <TableCell className="font-medium">{helper.person}</TableCell>
                                        <TableCell>{helper.count} Tugas</TableCell>
                                        <TableCell className="text-right font-semibold">Rp{helper.totalCommission.toLocaleString('id-ID')}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                    <CardFooter className="flex justify-end font-bold text-lg border-t pt-4 mt-4">
                        Total: Rp{totalHelperCommission.toLocaleString('id-ID')}
                    </CardFooter>
                </Card>
            </div>
             <CardFooter className="justify-center mt-6">
                <Button>Cetak Laporan</Button>
            </CardFooter>
        </div>
    );
}

    