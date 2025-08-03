
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BadgePercent, User, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { getSalesData, getInstallationData, clearCompletedData, type Sale, type Installation } from '@/lib/data-provider';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";


export default function CommissionPage() {
    const [salesData, setSalesData] = useState<Sale[]>([]);
    const [installationData, setInstallationData] = useState<Installation[]>([]);
    
    const { toast } = useToast();

    useEffect(() => {
        refreshData();
    }, []);

    const refreshData = () => {
        setSalesData(getSalesData());
        setInstallationData(getInstallationData());
    };
    
    const handlePrintAndClear = () => {
        clearCompletedData();
        refreshData();
        toast({
            title: "Laporan Dicetak & Data Dikosongkan",
            description: "Data komisi yang sudah selesai telah dibersihkan. Anda bisa memulai periode baru."
        });
    };

    const { aggregatedCs, aggregatedTechnicians, aggregatedHelpers, totalCsCommission, totalTechnicianCommission, totalHelperCommission, grandTotalCommission } = useMemo(() => {
        const calculateCommission = (principal: number, rate: number) => principal * rate;
        
        const csCommissions = salesData.map(sale => ({
            ...sale,
            commission: calculateCommission(sale.price, 0.01)
        }));

        const installationWithCommission = installationData.map(inst => ({
            ...inst,
            technicianCommission: calculateCommission(inst.serviceFee, 0.03),
            helperCommission: calculateCommission(inst.serviceFee, 0.02)
        }));
        
        const aggregateCommission = (data: any[], personKey: string, commissionKey: string, principalKey: string) => {
            const aggregation: Record<string, { totalCommission: number; count: number, totalPrincipal: number }> = {};
            data.forEach(item => {
                const person = item[personKey];
                if(!person) return;

                const principal = item[principalKey] || 0;
                if (!aggregation[person]) {
                    aggregation[person] = { totalCommission: 0, count: 0, totalPrincipal: 0 };
                }
                aggregation[person].totalCommission += item[commissionKey];
                aggregation[person].count += 1;
                aggregation[person].totalPrincipal += principal;
            });
            return Object.entries(aggregation).map(([person, data]) => ({ person, ...data }));
        };

        const totalCommission = (data: any[]) => data.reduce((sum, item) => sum + item.totalCommission, 0);

        const aggregatedCsData = aggregateCommission(csCommissions, 'cs', 'commission', 'price');
        const aggregatedTechniciansData = aggregateCommission(installationWithCommission, 'technician', 'technicianCommission', 'serviceFee');
        const aggregatedHelpersData = aggregateCommission(installationWithCommission, 'helper', 'helperCommission', 'serviceFee');

        const totalCs = totalCommission(aggregatedCsData);
        const totalTech = totalCommission(aggregatedTechniciansData);
        const totalHelper = totalCommission(aggregatedHelpersData);

        return {
            aggregatedCs: aggregatedCsData,
            aggregatedTechnicians: aggregatedTechniciansData,
            aggregatedHelpers: aggregatedHelpersData,
            totalCsCommission: totalCs,
            totalTechnicianCommission: totalTech,
            totalHelperCommission: totalHelper,
            grandTotalCommission: totalCs + totalTech + totalHelper,
        };
    }, [salesData, installationData]);


    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <BadgePercent className="h-8 w-8 text-primary" />
                        <div>
                            <CardTitle>Laporan Komisi</CardTitle>
                            <CardDescription>Ringkasan komisi untuk CS, teknisi, dan helper.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
            </Card>
            
            <h2 className="text-2xl font-bold">Ringkasan Komisi</h2>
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
             <Card>
                <CardHeader>
                    <CardTitle>Total Seluruh Komisi</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-4xl font-bold text-primary">Rp{grandTotalCommission.toLocaleString('id-ID')}</p>
                </CardContent>
                <CardFooter className="justify-center mt-2">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button>Cetak Laporan & Kosongkan Data</Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Apakah Anda yakin?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Tindakan ini akan menghapus semua data penjualan dan pemasangan yang telah selesai (progres 100%). Data ini tidak dapat dipulihkan. Lanjutkan?
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Batal</AlertDialogCancel>
                          <AlertDialogAction onClick={handlePrintAndClear}>Ya, Lanjutkan</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </CardFooter>
             </Card>
        </div>
    );
}
