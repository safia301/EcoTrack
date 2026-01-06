'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useActionState, useState } from "react";
import { Loader2 } from "lucide-react";
import { authenticate } from '@/lib/actions';

export default function LoginForm() {
  const { toast } = useToast();
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  useEffect(() => {
    if (errorMessage) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: errorMessage,
      });
    }
  }, [errorMessage, toast]);


  return (
    <form action={formAction} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="m@example.com"
          required
          disabled={isPending}
        />
      </div>
      <div className="grid gap-2">
        <div className="flex items-center">
          <Label htmlFor="password">Password</Label>
          <Link
            href="#"
            className="ml-auto inline-block text-sm underline"
          >
            Forgot your password?
          </Link>
        </div>
        <Input name="password" id="password" type="password" required defaultValue="password" disabled={isPending} />
      </div>
      {errorMessage && (
        <div className="flex items-center gap-2 text-sm text-destructive">
            <p>{errorMessage}</p>
        </div>
      )}
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Login
      </Button>
      <div className="mt-4 text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="underline">
          Sign up
        </Link>
      </div>
    </form>
  );
}
