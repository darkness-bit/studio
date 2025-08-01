import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';

export default function DashboardPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background">
            <Card className="w-full max-w-lg text-center shadow-2xl">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold text-primary">
                        Welcome to AIDE!
                    </CardTitle>
                    <CardDescription className="text-lg">
                        You have successfully logged in.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="mb-6">
                        This is your dashboard. Explore and manage your account from here.
                    </p>
                    <Button asChild>
                        <Link href="/login">Log Out</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
