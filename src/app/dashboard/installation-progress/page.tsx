"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Save, Clock, Package } from "lucide-react";

const initialInstallations = [
  { id: 1, name: 'Pemasangan Produk A', time: '08:00', progress: 20 },
  { id: 2, name: 'Pemasangan Produk B', time: '09:30', progress: 50 },
  { id: 3, name: 'Pemasangan Produk C', time: '11:00', progress: 0 },
  { id: 4, name: 'Pemasangan Produk D', time: '14:00', progress: 90 },
];

type Installation = typeof initialInstallations[0];

export default function InstallationProgressPage() {
  const [installations, setInstallations] = useState(initialInstallations);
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

  const handleSave = (id: number) => {
    const installation = installations.find(inst => inst.id === id);
    if (installation) {
        // Here you would typically send the data to your backend
        console.log(`Saving installation ${id}, progress: ${installation.progress}%, time: ${installation.time}`);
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
                <TableHead><Clock className="inline-block h-4 w-4 mr-2" />Jam</TableHead>
                <TableHead className="w-[40%]">Progres</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {installations.map((installation) => (
                <TableRow key={installation.id}>
                  <TableCell className="font-medium">{installation.name}</TableCell>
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
