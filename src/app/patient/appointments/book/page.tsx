
'use client';

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, ChevronLeft, Check, ArrowRight, User, Stethoscope, Calendar as CalendarStepIcon, PenSquare } from "lucide-react";
import Link from 'next/link';

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const FormSchema = z.object({
  department: z.string({
    required_error: "Please select a department.",
  }),
  doctor: z.string({
    required_error: "Please select a doctor.",
  }),
  appointmentDate: z.date({
    required_error: "A date for the appointment is required.",
  }),
  reason: z.string().max(250, "Reason must be 250 characters or less.").optional(),
});

const steps = [
    { id: 'Step 1', name: 'Service & Doctor', fields: ['department', 'doctor'], icon: Stethoscope },
    { id: 'Step 2', name: 'Date & Reason', fields: ['appointmentDate', 'reason'], icon: CalendarStepIcon },
    { id: 'Step 3', name: 'Confirmation', icon: PenSquare },
];


export default function BookAppointmentPage() {
    const { toast } = useToast()
    const [currentStep, setCurrentStep] = useState(0);

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {},
    });

    type FieldName = keyof z.infer<typeof FormSchema>;

    const next = async () => {
        const fields = steps[currentStep].fields;
        const output = await form.trigger(fields as FieldName[], { shouldFocus: true });

        if (!output) return;

        if (currentStep < steps.length - 1) {
             if (currentStep === steps.length - 2) {
                await form.handleSubmit(onSubmit)();
            }
            setCurrentStep(step => step + 1);
        }
    }

    const prev = () => {
        if (currentStep > 0) {
            setCurrentStep(step => step - 1);
        }
    }

    function onSubmit(data: z.infer<typeof FormSchema>) {
        // This will be triggered on the last step's "next"
        toast({
            title: "Appointment Requested!",
            description: (
                <div className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
                    <h3 className="text-white font-semibold mb-2">Review Your Request:</h3>
                    <pre><code className="text-white">{JSON.stringify(data, null, 2)}</code></pre>
                </div>
            ),
        });
    }

    return (
        <>
            <div className="flex items-center gap-4 mb-8">
                <Button variant="outline" size="icon" className="h-7 w-7" asChild>
                    <Link href="/patient/appointments">
                        <ChevronLeft className="h-4 w-4" />
                        <span className="sr-only">Back</span>
                    </Link>
                </Button>
                <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
                    Book a New Appointment
                </h1>
            </div>

            {/* Stepper */}
            <nav aria-label="Progress" className="mb-8">
                <ol role="list" className="space-y-4 md:flex md:space-x-8 md:space-y-0">
                    {steps.map((step, index) => (
                    <li key={step.name} className="md:flex-1">
                        {currentStep > index ? (
                        <div className="group flex w-full flex-col border-l-4 border-primary py-2 pl-4 transition-colors md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4">
                            <span className="text-sm font-medium text-primary transition-colors ">{step.id}</span>
                            <span className="text-sm font-medium">{step.name}</span>
                        </div>
                        ) : currentStep === index ? (
                        <div
                            className="flex w-full flex-col border-l-4 border-primary py-2 pl-4 md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4"
                            aria-current="step"
                        >
                            <span className="text-sm font-medium text-primary">{step.id}</span>
                            <span className="text-sm font-medium">{step.name}</span>
                        </div>
                        ) : (
                        <div className="group flex w-full flex-col border-l-4 border-border py-2 pl-4 transition-colors md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4">
                            <span className="text-sm font-medium text-muted-foreground transition-colors">{step.id}</span>
                            <span className="text-sm font-medium text-muted-foreground">{step.name}</span>
                        </div>
                        )}
                    </li>
                    ))}
                </ol>
            </nav>
            
            <Card>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                         <CardHeader>
                            <CardTitle>{steps[currentStep].name}</CardTitle>
                            <CardDescription>
                                {currentStep === 0 && "Choose a department and doctor for your appointment."}
                                {currentStep === 1 && "Select a date and tell us the reason for your visit."}
                                {currentStep === 2 && "Please review your appointment details below before confirming."}
                            </CardDescription>
                        </CardHeader>

                        <CardContent>
                            {/* Step 1 Content */}
                            <div className={cn(currentStep === 0 ? "block" : "hidden", "space-y-8")}>
                                <FormField
                                    control={form.control}
                                    name="department"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Department</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a department" />
                                            </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="laboratory">Laboratory</SelectItem>
                                                <SelectItem value="emergency-services">Emergency Services</SelectItem>
                                                <SelectItem value="obstetrics-gynecology">Obstetrics & Gynecology</SelectItem>
                                                <SelectItem value="general-surgery">General Surgery</SelectItem>
                                                <SelectItem value="pediatrics">Pediatrics</SelectItem>
                                                <SelectItem value="internal-medicine">Internal Medicine</SelectItem>
                                                <SelectItem value="public-health">Public Health Services</SelectItem>
                                                <SelectItem value="ultrasound">Ultrasound Scans</SelectItem>
                                                <SelectItem value="opd">Out-Patient Department</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="doctor"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Doctor</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a doctor" />
                                            </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                            <SelectItem value="dr-alfred-bortsie">Dr. Alfred Bortsie</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* Step 2 Content */}
                            <div className={cn(currentStep === 1 ? "block" : "hidden", "space-y-8")}>
                                <FormField
                                    control={form.control}
                                    name="appointmentDate"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                        <FormLabel>Appointment Date</FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                variant={"outline"}
                                                className={cn(
                                                    "w-[240px] pl-3 text-left font-normal",
                                                    !field.value && "text-muted-foreground"
                                                )}
                                                >
                                                {field.value ? (
                                                    format(field.value, "PPP")
                                                ) : (
                                                    <span>Pick a date</span>
                                                )}
                                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                </Button>
                                            </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                disabled={(date) =>
                                                    date < new Date() || date < new Date("1900-01-01")
                                                }
                                                initialFocus
                                            />
                                            </PopoverContent>
                                        </Popover>
                                        <FormDescription>
                                            Please select a preferred date for your appointment.
                                        </FormDescription>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="reason"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Reason for visit (optional)</FormLabel>
                                        <FormControl>
                                            <Textarea
                                            placeholder="Briefly describe the reason for your visit..."
                                            className="resize-none"
                                            {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                             {/* Step 3: Confirmation */}
                            {currentStep === 2 && (
                                <div className="space-y-6 text-sm">
                                    <h3 className="text-lg font-semibold">Confirm Your Details</h3>
                                    <div className="space-y-4 rounded-md border bg-muted/50 p-4">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Department</span>
                                            <span className="font-medium">{form.getValues('department')}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Doctor</span>
                                            <span className="font-medium">{form.getValues('doctor')}</span>
                                        </div>
                                         <div className="flex justify-between">
                                            <span className="text-muted-foreground">Date</span>
                                            <span className="font-medium">{format(form.getValues('appointmentDate'), 'PPP')}</span>
                                        </div>
                                         <div className="flex justify-between">
                                            <span className="text-muted-foreground">Reason</span>
                                            <span className="font-medium">{form.getValues('reason') || 'N/A'}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                        </CardContent>

                         <CardFooter className="justify-end gap-4">
                            <Button type="button" variant="ghost" onClick={prev} disabled={currentStep === 0}>
                                Back
                            </Button>
                            <Button type="button" onClick={next} disabled={currentStep === steps.length -1}>
                                {currentStep === steps.length - 2 ? "Review & Confirm" : "Next Step"}
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                             {currentStep === steps.length - 1 && (
                                <Button type="submit">
                                    <Check className="mr-2 h-4 w-4" />
                                    Submit Request
                                </Button>
                            )}
                        </CardFooter>

                    </form>
                </Form>
            </Card>
        </>
    )
}
