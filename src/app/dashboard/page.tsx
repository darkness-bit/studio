import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-6">
            <Card className="text-center shadow-lg">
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
                </CardContent>
            </Card>
        </div>
    )
}
