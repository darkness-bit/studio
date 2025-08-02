
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Save, Clock, Package, User, Pencil, MapPin, Calendar, PlusCircle, Trash2 } from "lucide-react";

const initialInstallations = [
  { id: 1, location: 'Gedung A, Lt. 5', itemType: 'CCTV Outdoor 5MP', time: '08:00', date: '2024-07-28', progress: 20, technician: 'Budi', isEditing: false },
  { id: 2, location: 'Ruko B, Area Kasir', itemType: 'CCTV Indoor 2MP', time: '09:30', date: '2024-07-28', progress: 50, technician: 'Andi', isEditing: false },
  { id: 3, location: 'Perumahan C, Blok-12', itemType: 'Paket 4-Kamera', time: '11:00', date: '2024-07-29', progress: 0, technician: 'Siti', isEditing: false },
  { id: 4, location: 'Gudang D, Pintu Masuk', itemType: 'CCTV Outdoor 8MP', time: '14:00', date: '2024-07-29', progress: 90, technician: 'Eka', isEditing: false },
];

type Installation = typeof initialInstallations[0];
type NewInstallation = { location: string; itemType: string; technician: string; };

export default function InstallationProgressPage() {
  const [installations, setInstallations] = useState(initialInstallations);
  const [tempData, setTempData] = useState<Record<number, Partial<Installation>>>({});
  const [newInstallation, setNewInstallation] = useState<NewInstallation>({ location: '', itemType: '', technician: '' });
  const { toast } = useToast();

  const handleProgressChange = (id: number, value: number[]) => {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false });
    const formattedDate = now.toISOString().split('T')[0];

    setInstallations(installations.map(inst => 
      inst.id === id ? { ...inst, progress: value[0], time: formattedTime, date: formattedDate } : inst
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
        [installation.id]: { 
          location: installation.location, 
          itemType: installation.itemType, 
          technician: installation.technician,
          time: installation.time
        } 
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
    const installation = installations.find(inst => inst.id === id);
    if (!installation) return;

    if (installation.isEditing) {
      setInstallations(installations.map(inst => 
        inst.id === id ? { ...inst, ...(tempData[id]), isEditing: false } : inst
      ));
      toast({
          title: "Informasi Diperbarui",
          description: `Data pemasangan telah diperbarui.`,
      });
    } else {
      console.log(`Saving installation ${id}, progress: ${installation.progress}%, time: ${installation.time}, technician: ${installation.technician}`);
      toast({
          title: "Progres Disimpan",
          description: `Progres untuk pemasangan di "${installation.location}" telah diperbarui menjadi ${installation.progress}%.`,
      });
    }
  };

  const handleNewInstallationChange = (field: keyof NewInstallation, value: string) => {
    setNewInstallation(prev => ({...prev, [field]: value}));
  };

  const handleAddNewInstallation = () => {
    if (!newInstallation.location || !newInstallation.itemType || !newInstallation.technician) {
      toast({
        variant: "destructive",
        title: "Gagal Menambah",
        description: "Semua kolom harus diisi.",
      });
      return;
    }

    const now = new Date();
    const newTask: Installation = {
      id: Date.now(),
      location: newInstallation.location,
      itemType: newInstallation.itemType,
      technician: newInstallation.technician,
      progress: 0,
      time: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }),
      date: now.toISOString().split('T')[0],
      isEditing: false,
    };
    
    setInstallations(prev => [...prev, newTask]);
    setNewInstallation({ location: '', itemType: '', technician: '' });
    toast({
      title: "Tugas Ditambahkan",
      description: `Tugas baru untuk ${newInstallation.technician} telah ditambahkan.`,
    });
  };

  const handleDelete = (id: number) => {
    const installation = installations.find(inst => inst.id === id);
    setInstallations(installations.filter(inst => inst.id !== id));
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
                <TableHead><Calendar className="inline-block h-4 w-4 mr-2" />Tgl & Waktu Progres</TableHead>
                <TableHead className="w-[30%]">Progres</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {installations.map((installation) => (
                <TableRow key={installation.id}>
                  <TableCell className="font-medium">
                    {installation.isEditing ? (
                      <Input
                        value={tempData[installation.id]?.location || ''}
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
                        value={tempData[installation.id]?.itemType || ''}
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
                        value={tempData[installation.id]?.technician || ''}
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
                        type="text"
                        placeholder="Mulai - Selesai"
                        value={tempData[installation.id]?.time || ''}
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
                    <div className="flex items-center gap-4">
                        <Slider
                            value={[installation.progress]}
                            onValueChange={(value) => handleProgressChange(installation.id, value)}
                            max={100}
                            step={1}
                            className="w-full"
                        />
                        <span className="font-semibold w-12 text-right">{installation.progress}%</span>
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
          <CardDescription>Masukkan detail tugas baru untuk teknisi.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <label className="text-sm font-medium">Tempat Pemasangan</label>
              <Input placeholder="Contoh: Gedung A, Lt. 1" value={newInstallation.location} onChange={(e) => handleNewInstallationChange('location', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Jenis Barang</label>
              <Input placeholder="Contoh: CCTV Indoor 2MP" value={newInstallation.itemType} onChange={(e) => handleNewInstallationChange('itemType', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Teknisi</label>
              <Input placeholder="Nama Teknisi" value={newInstallation.technician} onChange={(e) => handleNewInstallationChange('technician', e.target.value)} />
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
