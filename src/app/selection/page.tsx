import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import { BarChart, Users, Settings } from 'lucide-react';

export default function SelectionPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-bold text-primary tracking-tight">
                    Main Menu
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Please select an option to continue to the dashboard.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                <Link href="/dashboard">
                    <Card className="group transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer h-full flex flex-col text-center shadow-lg hover:shadow-2xl rounded-xl overflow-hidden">
                        <CardHeader className="flex-grow">
                            <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-4">
                                <BarChart className="h-10 w-10 text-primary" />
                            </div>
                            <CardTitle className="text-2xl font-semibold text-primary">Option 1</CardTitle>
                             <CardDescription className="mt-2 text-base">
                                Access detailed analytics and reports.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
                <Link href="/dashboard">
                    <Card className="group transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer h-full flex flex-col text-center shadow-lg hover:shadow-2xl rounded-xl overflow-hidden">
                        <CardHeader className="flex-grow">
                            <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-4">
                                <Users className="h-10 w-10 text-primary" />
                            </div>
                            <CardTitle className="text-2xl font-semibold text-primary">Option 2</CardTitle>
                            <CardDescription className="mt-2 text-base">
                                Manage users and their permissions.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
                <Link href="/dashboard">
                    <Card className="group transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer h-full flex flex-col text-center shadow-lg hover:shadow-2xl rounded-xl overflow-hidden">
                        <CardHeader className="flex-grow">
                            <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-4">
                                <Settings className="h-10 w-10 text-primary" />
                            </div>
                            <CardTitle className="text-2xl font-semibold text-primary">Option 3</CardTitle>
                            <CardDescription className="mt-2 text-base">
                                Configure your application settings.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
            </div>
        </div>
    );
}
