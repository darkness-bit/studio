
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BadgePercent, User, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock data from other pages
const salesData = [
  { id: 1, name: 'Produk A', price: 150000, cs: 'Anna' },
  { id: 2, name: 'Produk B', price: 250000, cs: 'Anna' },
  { id: 3, name: 'Produk C', price: 350000, cs: 'Benny' },
  { id: 4, name: 'Produk D', price: 450000, cs: 'Benny' },
];

const installationData = [
  { id: 1, location: 'Gedung A, Lt. 5', technician: 'Budi', helper: 'Joko', serviceFee: 200000 },
  { id: 2, location: 'Ruko B, Area Kasir', technician: 'Andi', helper: 'Joko', serviceFee: 150000 },
  { id: 3, location: 'Perumahan C, Blok-12', technician: 'Siti', helper: 'Rina', serviceFee: 300000 },
  { id: 4, location: 'Gudang D, Pintu Masuk', technician: 'Eka', helper: 'Rina', serviceFee: 250000 },
];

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

// Aggregate commissions by person
const aggregateCommission = (data: any[], personKey: string, commissionKey: string, otherKeys: string[] = []) => {
    const aggregation: Record<string, { totalCommission: number, details: any[] }> = {};

    data.forEach(item => {
        const person = item[personKey];
        if (!aggregation[person]) {
            aggregation[person] = { totalCommission: 0, details: [] };
        }
        aggregation[person].totalCommission += item[commissionKey];
        aggregation[person].details.push(item);
    });
    
    return Object.entries(aggregation).map(([person, data]) => ({
        person,
        totalCommission: data.totalCommission,
        count: data.details.length
    }));
};

const aggregatedCs = aggregateCommission(csCommissions, 'cs', 'commission');
const aggregatedTechnicians = aggregateCommission(technicianCommissions, 'technician', 'commission');
const aggregatedHelpers = aggregateCommission(helperCommissions, 'helper', 'commission');


export default function CommissionPage() {

    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <BadgePercent className="h-8 w-8 text-primary" />
                        <div>
                            <CardTitle>Laporan Komisi</CardTitle>
                            <CardDescription>Rincian komisi untuk setiap peran berdasarkan data penjualan dan pemasangan.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
            </Card>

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
                                    <TableHead>Total Penjualan</TableHead>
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
                </Card>
            </div>
             <CardFooter className="justify-center">
                <Button>Cetak Laporan</Button>
            </CardFooter>
        </div>
    );
}
