
"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useAuth, initiateEmailSignIn, useUser } from "@/firebase";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  fileNumber: z.string().min(1, "File number is required"),
  pin: z.string().min(4, "PIN must be at least 4 characters"),
});

// This is a mock lookup. In a real app, this should be a secure server-side lookup.
const fileNumberToEmailMap: { [key: string]: string } = {
  "21212121": "test.patient.21212121@bortsie.com",
  "12345678": "jane.doe.12345678@bortsie.com",
  "98765432": "naziru.mohammed.98765432@bortsie.com",
};

export function PatientLoginForm() {
  const { toast } = useToast();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    // This effect handles redirecting the user if they are already logged in
    // or after a successful login.
    if (!isUserLoading && user) {
      setIsRedirecting(true);
      router.push('/patient/dashboard');
    }
  }, [user, isUserLoading, router]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);

    if (!auth) {
        toast({
            variant: "destructive",
            title: "Login Failed",
            description: "Authentication service is not ready. Please try again.",
        });
        setIsLoading(false);
        return;
    }

    const email = fileNumberToEmailMap[values.fileNumber];

    if (!email) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid file number.",
      });
      setIsLoading(false);
      return;
    }

    // Use a separate listener for the sign-in result to handle errors
    const unsubscribe = auth.onAuthStateChanged((currentUser, error) => {
        unsubscribe(); // Unsubscribe immediately after first trigger
        setIsLoading(false);

        if (error || !currentUser) {
            const errorCode = (error as any)?.code;
            if (errorCode === 'auth/invalid-credential' || errorCode === 'auth/wrong-password' || errorCode === 'auth/user-not-found') {
                toast({
                    variant: "destructive",
                    title: "Login Failed",
                    description: "Invalid file number or PIN.",
                });
            } else {
                toast({
                    variant: "destructive",
                    title: "Login Failed",
                    description: error?.message || "An unexpected authentication error occurred.",
                });
            }
        }
        // The main useEffect will handle the redirect on successful login
    });

    initiateEmailSignIn(auth, email, values.pin);
  };

  const isButtonDisabled = isLoading || isRedirecting || isUserLoading;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
        <FormField
          control={form.control}
          name="fileNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>File Number</FormLabel>
              <FormControl>
                <Input placeholder="Your file number" {...field} disabled={isButtonDisabled} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>PIN</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Your PIN" {...field} disabled={isButtonDisabled} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isButtonDisabled}>
          {(isLoading || isRedirecting) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isRedirecting ? 'Redirecting...' : 'Login'}
        </Button>
      </form>
    </Form>
  );
}
