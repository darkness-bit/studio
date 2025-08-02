
"use client";

import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from 'next/link';
import { SlidersHorizontal, UserCheck, Wrench } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface User {
    username: string;
    jobs: 'CS' | 'Teknisi' | 'Supervisor';
}

const ROLES = {
    CS: {
        href: "/dashboard/sales?role=admin",
        icon: <SlidersHorizontal className="h-10 w-10 text-primary" />,
        title: "CS",
        description: "Kelola pengguna dan hak akses sistem.",
    },
    Teknisi: {
        href: "/dashboard/installation-progress?role=technician",
        icon: <Wrench className="h-10 w-10 text-primary" />,
        title: "TEKNISI",
        description: "Akses fitur untuk operasional lapangan.",
    },
    Supervisor: {
        href: "/dashboard?role=supervisor",
        icon: <UserCheck className="h-10 w-10 text-primary" />,
        title: "SUPERVISOR",
        description: "Masuk ke sesi pribadi yang aman.",
    },
};

export default function SelectionPage() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const currentUserData = localStorage.getItem('currentUser');
        if (currentUserData) {
            setUser(JSON.parse(currentUserData));
        }
        setLoading(false);
    }, []);

    const renderCards = () => {
        if (loading) {
            return (
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                    <Skeleton className="h-48 w-full rounded-xl" />
                    <Skeleton className="h-48 w-full rounded-xl" />
                    <Skeleton className="h-48 w-full rounded-xl" />
                </div>
            )
        }

        if (!user) {
            return <p className="text-muted-foreground">Tidak dapat memuat data pengguna. Silakan coba login kembali.</p>;
        }

        let rolesToShow: (keyof typeof ROLES)[] = [];

        switch (user.jobs) {
            case 'CS':
                rolesToShow = ['CS'];
                break;
            case 'Teknisi':
                rolesToShow = ['Teknisi'];
                break;
            case 'Supervisor':
                rolesToShow = ['CS', 'Teknisi', 'Supervisor'];
                break;
            default:
                break;
        }

        return (
            <div className={`grid grid-cols-1 ${rolesToShow.length > 1 ? 'md:grid-cols-3' : 'md:grid-cols-1'} gap-8 w-full max-w-5xl`}>
                {rolesToShow.map(roleKey => {
                    const role = ROLES[roleKey];
                    return (
                        <Link href={role.href} key={role.title}>
                            <Card className="group transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer h-full flex flex-col text-center shadow-lg hover:shadow-2xl rounded-xl overflow-hidden">
                                <CardHeader className="flex-grow">
                                    <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-4">
                                        {role.icon}
                                    </div>
                                    <CardTitle className="text-2xl font-semibold text-primary">{role.title}</CardTitle>
                                    <CardDescription className="mt-2 text-base">
                                        {role.description}
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </Link>
                    )
                })}
            </div>
        )
    };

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
            {renderCards()}
        </div>
    );
}
