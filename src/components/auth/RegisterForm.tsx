
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { RegisterSchema } from "@/lib/schemas";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Lock, User, Briefcase, KeyRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SUPERVISOR_CODE = "202123";

export function RegisterForm() {
  const [isPending, startTransition] = useTransition();
  const [isSupervisorEnabled, setIsSupervisorEnabled] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      username: "",
      jobs: undefined,
      password: "",
      confirmPassword: "",
      accessCode: "",
    },
  });

  const handleAccessCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const code = e.target.value;
    form.setValue("accessCode", code);
    if (code === SUPERVISOR_CODE) {
      setIsSupervisorEnabled(true);
    } else {
      setIsSupervisorEnabled(false);
      if (form.getValues("jobs") === "Supervisor") {
        form.setValue("jobs", undefined);
      }
    }
  };

  const onSubmit = (values: z.infer<typeof RegisterSchema>) => {
    startTransition(() => {
        // Simulate API call
        setTimeout(() => {
            const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
            const userExists = existingUsers.some((user: any) => user.username === values.username);

            if (userExists) {
                toast({
                    variant: "destructive",
                    title: "Registration Failed",
                    description: "Username already exists. Please choose another one.",
                });
                return;
            }

            const newUser = {
                username: values.username,
                password: values.password,
                jobs: values.jobs,
            };
            existingUsers.push(newUser);
            localStorage.setItem('users', JSON.stringify(existingUsers));

            toast({
                title: "Registration Successful",
                description: "Your account has been created. Please log in.",
            });
            router.push("/login");
        }, 1000);
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <FormControl>
                  <Input {...field} placeholder="yourusername" disabled={isPending} className="pl-10" />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="accessCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Kode Akses (Opsional)</FormLabel>
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <FormControl>
                  <Input 
                    {...field} 
                    placeholder="Masukkan kode untuk peran khusus" 
                    disabled={isPending} 
                    className="pl-10"
                    onChange={handleAccessCodeChange}
                   />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="jobs"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Jobs</FormLabel>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <FormControl>
                  <Select onValueChange={field.onChange} value={field.value} disabled={isPending}>
                    <SelectTrigger className="pl-10">
                      <SelectValue placeholder="Select a job" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CS">CS</SelectItem>
                      <SelectItem value="Teknisi">Teknisi</SelectItem>
                      {isSupervisorEnabled && <SelectItem value="Supervisor">Supervisor</SelectItem>}
                    </SelectContent>
                  </Select>
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <FormControl>
                  <Input
                    {...field}
                    placeholder="••••••••"
                    type="password"
                    disabled={isPending}
                    className="pl-10"
                  />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <FormControl>
                  <Input
                    {...field}
                    placeholder="••••••••"
                    type="password"
                    disabled={isPending}
                    className="pl-10"
                  />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Create Account
        </Button>
      </form>
    </Form>
  );
}
