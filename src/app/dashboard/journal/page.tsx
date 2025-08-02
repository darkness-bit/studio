
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookText, Wrench, ShoppingCart, Copy, ClipboardCopy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

// Data tiruan dari halaman lain
const installationData = [
  { id: 1, location: 'Gedung A, Lt. 5', itemType: 'CCTV Outdoor 5MP', progress: 20, technician: 'Budi', date: '2024-07-28' },
  { id: 2, location: 'Ruko B, Area Kasir', itemType: 'CCTV Indoor 2MP', progress: 50, technician: 'Andi', date: '2024-07-28' },
];

const salesData = [
  { id: 1, name: 'Produk A', orderDate: '2024-07-25', note: 'Pemasangan mendesak' },
  { id: 3, name: 'Produk C', orderDate: '2024-07-26', note: 'Customer prioritas' },
];

// Menggabungkan dan memformat data untuk jurnal
const journalEntries = [
  ...installationData.map(item => ({
    id: `inst-${item.id}`,
    date: item.date,
    type: 'Pemasangan',
    description: `Progres pemasangan ${item.itemType} di ${item.location} oleh ${item.technician} mencapai ${item.progress}%.`,
    icon: <Wrench className="h-5 w-5 text-blue-500" />,
    variant: 'secondary' as const,
  })),
  ...salesData.map(item => ({
    id: `sale-${item.id}`,
    date: item.orderDate,
    type: 'Penjualan',
    description: `Catatan untuk penjualan ${item.name}: "${item.note}".`,
    icon: <ShoppingCart className="h-5 w-5 text-green-500" />,
    variant: 'default' as const,
  }))
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());


export default function JournalPage() {
  const { toast } = useToast();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Tersalin!",
      description: "Deskripsi aktivitas telah disalin ke clipboard.",
    });
  };

  const handleCopyAll = () => {
    const allEntriesText = journalEntries.map(entry => {
      const date = new Date(entry.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
      return `[${entry.type} - ${date}]\n${entry.description}`;
    }).join('\n\n');

    navigator.clipboard.writeText(`Jurnal Aktivitas\n\n${allEntriesText}`);
    toast({
      title: "Semua Tersalin!",
      description: "Seluruh jurnal aktivitas telah disalin ke clipboard.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div className="space-y-1.5">
                <CardTitle className="flex items-center gap-2">
                <BookText className="h-6 w-6 text-primary" />
                Jurnal Aktivitas
                </CardTitle>
                <CardDescription>Catatan gabungan dari progres pemasangan dan penjualan.</CardDescription>
            </div>
            <Button variant="outline" onClick={handleCopyAll} disabled={journalEntries.length === 0}>
                <ClipboardCopy className="mr-2 h-4 w-4" />
                Salin Semua
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {journalEntries.map((entry) => (
            <div key={entry.id} className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                {entry.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                   <p className="font-semibold">{entry.type}</p>
                   <p className="text-sm text-muted-foreground">{new Date(entry.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-sm text-muted-foreground">
                    {entry.description}
                  </p>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleCopy(entry.description)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
           {journalEntries.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
                <p>Belum ada aktivitas yang tercatat.</p>
            </div>
           )}
        </div>
      </CardContent>
    </Card>
  );
}
