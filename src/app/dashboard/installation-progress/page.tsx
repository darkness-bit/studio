
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Save, Clock, Package, User, Pencil, MapPin, Calendar, PlusCircle, Trash2 } from "lucide-react";
import { getInstallationData, addInstallation, updateInstallation, deleteInstallation, getSalesData, deleteSale, type Installation, type Sale } from '@/lib/data-provider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type NewInstallation = { 
  saleId: string; 
  technician: string;
  helper: string;
};

export default function InstallationProgressPage() {
  const [installations, setInstallations] = useState<Installation[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [tempData, setTempData] = useState<Record<number, Partial<Installation>>>({});
  const [newInstallation, setNewInstallation] = useState<NewInstallation>({ saleId: '', technician: '', helper: '' });
  const { toast } = useToast();

  useEffect(() => {
    refreshAllData();
  }, []);

  const refreshAllData = () => {
    setInstallations(getInstallationData().filter(inst => inst.progress < 100));
    setSales(getSalesData());
  }
  
  const handleProgressChange = (id: number, value: string) => {
    const progress = parseInt(value, 10);
    const now = new Date();
    const formattedTime = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false });
    const formattedDate = now.toISOString().split('T')[0];

    setInstallations(installations.map(inst => 
      inst.id === id ? { ...inst, progress: isNaN(progress) ? 0 : Math.max(0, Math.min(100, progress)), time: formattedTime, date: formattedDate } : inst
    ));
  };
  
  const handleEditToggle = (installation: Installation) => {
    const isEditing = !installation.isEditing;
    setInstallations(installations.map(inst =>
      inst.id === installation.id ? { ...inst, isEditing } : { ...inst, isEditing: false }
    ));

    if (isEditing) {
      setTempData(prev => ({ 
        ...prev, 
        [installation.id]: { ...installation } 
      }));
    } else {
        setTempData(prev => {
            const newState = {...prev};
            delete newState[installation.id];
            return newState;
        })
    }
  };

  const handleInputChange = (id: number, field: keyof Installation, value: string) => {
    setTempData(prev => ({ 
      ...prev, 
      [id]: { ...prev[id], [field]: value } 
    }));
  };

  const handleSave = (id: number) => {
    const installationToSave = installations.find(inst => inst.id === id);
    if (!installationToSave) return;
    
    // If we are in edit mode, we use the temp data
    const editedData = tempData[id];

    const dataToUpdate = installationToSave.isEditing && editedData 
      ? { ...installationToSave, ...editedData, isEditing: false }
      : { ...installationToSave };

    updateInstallation(id, dataToUpdate);
    
    if (dataToUpdate.progress === 100) {
        toast({
            title: "Tugas Selesai",
            description: `Tugas di "${dataToUpdate.location}" telah selesai dan dihapus dari daftar.`,
        });
    } else {
        toast({
            title: installationToSave.isEditing ? "Informasi Diperbarui" : "Progres Disimpan",
            description: installationToSave.isEditing 
                ? `Data pemasangan telah diperbarui.`
                : `Progres untuk pemasangan di "${dataToUpdate.location}" telah diperbarui menjadi ${dataToUpdate.progress}%.`,
        });
    }

    refreshAllData(); // This will re-filter the list, removing 100% completed tasks
    setTempData(prev => { const ns = {...prev}; delete ns[id]; return ns; });
  };

  const handleNewInstallationChange = (field: keyof NewInstallation, value: string) => {
    setNewInstallation(prev => ({...prev, [field]: value}));
  };

  const handleAddNewInstallation = () => {
    if (!newInstallation.saleId || !newInstallation.technician || !newInstallation.helper) {
      toast({
        variant: "destructive",
        title: "Gagal Menambah",
        description: "Semua kolom harus diisi.",
      });
      return;
    }

    const selectedSale = sales.find(s => s.id === Number(newInstallation.saleId));

    if(!selectedSale){
       toast({
        variant: "destructive",
        title: "Gagal Menambah",
        description: "Data penjualan tidak ditemukan.",
      });
      return;
    }

    addInstallation({
      location: selectedSale.note || 'Lokasi tidak ada catatan', // Use note as location, or default
      itemType: selectedSale.name,
      technician: newInstallation.technician,
      helper: newInstallation.helper,
      serviceFee: 200000, // Default fee
    });
    
    // Delete the sale after it has been assigned
    deleteSale(selectedSale.id);

    refreshAllData();
    setNewInstallation({ saleId: '', technician: '', helper: '' });
    toast({
      title: "Tugas Ditambahkan",
      description: `Tugas baru untuk ${newInstallation.technician} telah ditambahkan dan data penjualan telah dihapus.`,
    });
  };

  const handleDelete = (id: number) => {
    const installation = installations.find(inst => inst.id === id);
    deleteInstallation(id);
    refreshAllData();
    toast({
      variant: "destructive",
      title: "Tugas Dihapus",
      description: `Tugas pemasangan di "${installation?.location}" telah dihapus.`,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Progres Pemasangan Produk</CardTitle>
          <CardDescription>Lacak dan perbarui progres pemasangan produk secara manual.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead><MapPin className="inline-block h-4 w-4 mr-2" />Tempat Pemasangan</TableHead>
                <TableHead><Package className="inline-block h-4 w-4 mr-2" />Jenis Barang</TableHead>
                <TableHead><User className="inline-block h-4 w-4 mr-2" />Teknisi</TableHead>
                <TableHead><User className="inline-block h-4 w-4 mr-2" />Helper</TableHead>
                <TableHead><Calendar className="inline-block h-4 w-4 mr-2" />Tgl & Waktu Progres</TableHead>
                <TableHead className="w-[15%]">Progres</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {installations.map((installation) => (
                <TableRow key={installation.id}>
                  <TableCell className="font-medium">
                    {installation.isEditing ? (
                      <Input
                        value={tempData[installation.id]?.location ?? installation.location}
                        onChange={(e) => handleInputChange(installation.id, 'location', e.target.value)}
                        className="w-40"
                      />
                    ) : (
                      installation.location
                    )}
                  </TableCell>
                  <TableCell>
                    {installation.isEditing ? (
                      <Input
                        value={tempData[installation.id]?.itemType ?? installation.itemType}
                        onChange={(e) => handleInputChange(installation.id, 'itemType', e.target.value)}
                        className="w-40"
                      />
                    ) : (
                      installation.itemType
                    )}
                  </TableCell>
                  <TableCell>
                    {installation.isEditing ? (
                      <Input
                        value={tempData[installation.id]?.technician ?? installation.technician}
                        onChange={(e) => handleInputChange(installation.id, 'technician', e.target.value)}
                        className="w-32"
                      />
                    ) : (
                      installation.technician
                    )}
                  </TableCell>
                  <TableCell>
                    {installation.isEditing ? (
                      <Input
                        value={tempData[installation.id]?.helper ?? installation.helper}
                        onChange={(e) => handleInputChange(installation.id, 'helper', e.target.value)}
                        className="w-32"
                      />
                    ) : (
                      installation.helper
                    )}
                  </TableCell>
                  <TableCell>
                     {installation.isEditing ? (
                      <Input
                        type="text"
                        placeholder="Mulai - Selesai"
                        value={tempData[installation.id]?.time ?? installation.time}
                        onChange={(e) => handleInputChange(installation.id, 'time', e.target.value)}
                        className="w-32"
                      />
                    ) : (
                      <>
                        <div>{new Date(installation.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric'})}</div>
                        <div className="text-muted-foreground text-xs">{installation.time}</div>
                      </>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={installation.progress}
                        onChange={(e) => handleProgressChange(installation.id, e.target.value)}
                        max={100}
                        min={0}
                        className="w-20 text-center"
                      />
                      <span className="font-semibold">%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                     <Button size="icon" variant="ghost" onClick={() => handleEditToggle(installation)} className="h-8 w-8">
                        <Pencil className="h-4 w-4 text-primary" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => handleDelete(installation.id)} className="h-8 w-8">
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                    <Button size="sm" onClick={() => handleSave(installation.id)}>
                        <Save className="h-4 w-4 mr-2" />
                        Simpan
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
          <CardTitle className="flex items-center gap-2"><PlusCircle className="h-5 w-5" />Tambah Tugas Pemasangan Baru</CardTitle>
          <CardDescription>Pilih dari daftar penjualan, lalu tentukan teknisi dan helper untuk tugas baru.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2 col-span-1 md:col-span-2">
                <label className="text-sm font-medium">Pilih dari Penjualan</label>
                <Select value={newInstallation.saleId} onValueChange={(value) => handleNewInstallationChange('saleId', value)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Pilih produk yang terjual..." />
                    </SelectTrigger>
                    <SelectContent>
                        {sales.map(sale => (
                            <SelectItem key={sale.id} value={String(sale.id)}>
                                {sale.name} - ({sale.note})
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Teknisi</label>
              <Input placeholder="Nama Teknisi" value={newInstallation.technician} onChange={(e) => handleNewInstallationChange('technician', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Helper</label>
              <Input placeholder="Nama Helper" value={newInstallation.helper} onChange={(e) => handleNewInstallationChange('helper', e.target.value)} />
            </div>
            <Button onClick={handleAddNewInstallation} className="self-end">
              <PlusCircle className="mr-2 h-4 w-4" /> Tambah Tugas
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

    