"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Save, Clock, Package, User, Pencil } from "lucide-react";

const initialInstallations = [
  { id: 1, name: 'Pemasangan Produk A', time: '08:00', progress: 20, technician: 'Budi', isEditingTechnician: false },
  { id: 2, name: 'Pemasangan Produk B', time: '09:30', progress: 50, technician: 'Andi', isEditingTechnician: false },
  { id: 3, name: 'Pemasangan Produk C', time: '11:00', progress: 0, technician: 'Siti', isEditingTechnician: false },
  { id: 4, name: 'Pemasangan Produk D', time: '14:00', progress: 90, technician: 'Eka', isEditingTechnician: false },
];

type Installation = typeof initialInstallations[0];

export default function InstallationProgressPage() {
  const [installations, setInstallations] = useState(initialInstallations);
  const [tempTechnician, setTempTechnician] = useState<Record<number, string>>({});
  const { toast } = useToast();

  const handleProgressChange = (id: number, value: number[]) => {
    const currentTime = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    setInstallations(installations.map(inst => 
      inst.id === id ? { ...inst, progress: value[0], time: currentTime } : inst
    ));
  };
  
  const handleEditTechnician = (installation: Installation) => {
    if (!installation.isEditingTechnician) {
      setTempTechnician(prev => ({ ...prev, [installation.id]: installation.technician }));
    }
    setInstallations(installations.map(inst =>
      inst.id === installation.id ? { ...inst, isEditingTechnician: !inst.isEditingTechnician } : { ...inst, isEditingTechnician: false }
    ));
  };

  const handleTechnicianNameChange = (id: number, value: string) => {
    setTempTechnician(prev => ({ ...prev, [id]: value }));
  };

  const handleSaveTechnician = (id: number) => {
    setInstallations(installations.map(inst => 
      inst.id === id ? { ...inst, technician: tempTechnician[id], isEditingTechnician: false } : inst
    ));
    toast({
        title: "Nama Teknisi Disimpan",
        description: `Nama teknisi telah diperbarui.`,
    });
  };

  const handleSave = (id: number) => {
    const installation = installations.find(inst => inst.id === id);
    if (installation) {
        if(installation.isEditingTechnician) {
            handleSaveTechnician(id);
        }
        console.log(`Saving installation ${id}, progress: ${installation.progress}%, time: ${installation.time}, technician: ${installation.technician}`);
        toast({
            title: "Progres Disimpan",
            description: `Progres untuk "${installation.name}" telah diperbarui menjadi ${installation.progress}%.`,
        });
    }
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
                <TableHead><Package className="inline-block h-4 w-4 mr-2" />Nama Pemasangan</TableHead>
                <TableHead><User className="inline-block h-4 w-4 mr-2" />Teknisi</TableHead>
                <TableHead><Clock className="inline-block h-4 w-4 mr-2" />Jam</TableHead>
                <TableHead className="w-[30%]">Progres</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {installations.map((installation) => (
                <TableRow key={installation.id}>
                  <TableCell className="font-medium">{installation.name}</TableCell>
                  <TableCell>
                    {installation.isEditingTechnician ? (
                      <Input
                        value={tempTechnician[installation.id] || ''}
                        onChange={(e) => handleTechnicianNameChange(installation.id, e.target.value)}
                        className="w-32"
                      />
                    ) : (
                      <div className="flex items-center gap-2">
                        {installation.technician}
                        <Button size="icon" variant="ghost" onClick={() => handleEditTechnician(installation)} className="h-6 w-6">
                            <Pencil className="h-3 w-3 text-primary" />
                        </Button>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>{installation.time}</TableCell>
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
                  <TableCell className="text-right">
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
    </div>
  );
}
