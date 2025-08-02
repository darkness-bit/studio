import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import { SlidersHorizontal, Briefcase, Lock, UserCheck, Wrench } from 'lucide-react';

export default function SelectionPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-bold text-primary tracking-tight">
                    Pilih Sesi Login
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Silakan pilih salah satu opsi di bawah ini untuk melanjutkan.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                <Link href="/dashboard/sales?role=admin">
                    <Card className="group transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer h-full flex flex-col text-center shadow-lg hover:shadow-2xl rounded-xl overflow-hidden">
                        <CardHeader className="flex-grow">
                            <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-4">
                                <SlidersHorizontal className="h-10 w-10 text-primary" />
                            </div>
                            <CardTitle className="text-2xl font-semibold text-primary">Admin</CardTitle>
                             <CardDescription className="mt-2 text-base">
                                Kelola pengguna dan hak akses sistem.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
                <Link href="/dashboard/installation-progress?role=technician">
                    <Card className="group transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer h-full flex flex-col text-center shadow-lg hover:shadow-2xl rounded-xl overflow-hidden">
                        <CardHeader className="flex-grow">
                            <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-4">
                                <Wrench className="h-10 w-10 text-primary" />
                            </div>
                            <CardTitle className="text-2xl font-semibold text-primary">TEKNISI</CardTitle>
                            <CardDescription className="mt-2 text-base">
                                Akses fitur untuk operasional lapangan.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
                <Link href="/dashboard?role=supervisor">
                    <Card className="group transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer h-full flex flex-col text-center shadow-lg hover:shadow-2xl rounded-xl overflow-hidden">
                        <CardHeader className="flex-grow">
                            <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-4">
                                <UserCheck className="h-10 w-10 text-primary" />
                            </div>
                            <CardTitle className="text-2xl font-semibold text-primary">SUPERVISOR</CardTitle>
                            <CardDescription className="mt-2 text-base">
                                Masuk ke sesi pribadi yang aman.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
            </div>
        </div>
    );
}
