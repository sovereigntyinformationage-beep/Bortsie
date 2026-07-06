
'use client';

import { useState } from 'react';
import { PlusCircle, Loader2 } from 'lucide-react';
import {
  Line,
  LineChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { collection, query, orderBy } from 'firebase/firestore';

import { useUser, useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChartContainer } from '@/components/ui/chart';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const readingSchema = z.object({
  level: z.coerce.number().min(1, 'Glucose level is required.'),
  timeOfDay: z.string().min(1, 'Time of day is required.'),
});

const chartConfig = {
  glucose: {
    label: 'Glucose Level',
    color: 'hsl(var(--chart-1))',
  },
};

function AddReadingDialog({ patientId }: { patientId: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const firestore = useFirestore();
    const { toast } = useToast();

    const form = useForm<z.infer<typeof readingSchema>>({
        resolver: zodResolver(readingSchema),
        defaultValues: { level: '' as any, timeOfDay: '' },
    });

    async function onSubmit(values: z.infer<typeof readingSchema>) {
        if (!firestore || !patientId) {
            toast({ variant: 'destructive', title: 'Error', description: 'Could not save reading. Please try again.' });
            return;
        }

        const readingData = {
            ...values,
            patientId,
            date: new Date().toISOString(),
        };

        const readingsCollection = collection(firestore, `patients/${patientId}/glucoseReadings`);
        addDocumentNonBlocking(readingsCollection, readingData);

        toast({ title: 'Success', description: 'Your glucose reading has been saved.' });
        form.reset();
        setIsOpen(false);
    }

    return (
         <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button size="sm" className="h-8 gap-1">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Add Reading
                    </span>
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add New Glucose Reading</DialogTitle>
                    <DialogDescription>
                        Enter your blood glucose measurement.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="level"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Level (mg/dL)</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="e.g., 100" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="timeOfDay"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Time of Day</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select time of day" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="before-breakfast">Before Breakfast</SelectItem>
                                            <SelectItem value="after-breakfast">After Breakfast</SelectItem>
                                            <SelectItem value="before-lunch">Before Lunch</SelectItem>
                                            <SelectItem value="after-lunch">After Lunch</SelectItem>
                                            <SelectItem value="before-dinner">Before Dinner</SelectItem>
                                            <SelectItem value="after-dinner">After Dinner</SelectItem>
                                            <SelectItem value="bedtime">Bedtime</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <DialogFooter>
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Reading
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}

export default function GlucoseMonitoringPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const glucoseReadingsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(
            collection(firestore, `patients/${user.uid}/glucoseReadings`),
            orderBy('date', 'desc')
        );
    }, [firestore, user]);

    const { data: glucoseData, isLoading: areReadingsLoading, error } = useCollection(glucoseReadingsQuery);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            timeZone: 'UTC',
            month: 'numeric',
            day: 'numeric',
            year: 'numeric'
        });
    }

    const formatChartDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            timeZone: 'UTC',
        });
    }
    
    const isLoading = isUserLoading || areReadingsLoading;

    if (isLoading) {
        return <div className="flex h-full w-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>
    }

    if (error) {
        return <div className="text-red-500">Error loading readings: {error.message}</div>
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl">Blood Glucose Monitoring</h1>
                <div className="ml-auto">
                    {user && <AddReadingDialog patientId={user.uid} />}
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Glucose Trends</CardTitle>
                    <CardDescription>Your recent blood glucose readings.</CardDescription>
                </CardHeader>
                <CardContent>
                    {glucoseData && glucoseData.length > 0 ? (
                        <ChartContainer config={chartConfig} className="h-[300px] w-full">
                            <LineChart data={glucoseData.slice().reverse()} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" tickFormatter={(value) => formatChartDate(value)} />
                                <YAxis domain={['auto', 'auto']} label={{ value: 'mg/dL', angle: -90, position: 'insideLeft' }}/>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--background))',
                                        borderColor: 'hsl(var(--border))',
                                    }}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="level" stroke={chartConfig.glucose.color} strokeWidth={2} name="Glucose Level" />
                            </LineChart>
                        </ChartContainer>
                    ) : (
                        <div className="text-center text-muted-foreground p-8">No glucose data recorded yet. Add a reading to see your trends.</div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Readings</CardTitle>
                    <CardDescription>A log of your most recent blood glucose measurements.</CardDescription>
                </CardHeader>
                <CardContent>
                    {glucoseData && glucoseData.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Glucose (mg/dL)</TableHead>
                                    <TableHead>Time of Day</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {glucoseData.map((reading) => (
                                    <TableRow key={reading.id}>
                                        <TableCell>{formatDate(reading.date)}</TableCell>
                                        <TableCell>{reading.level}</TableCell>
                                        <TableCell>{reading.timeOfDay}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                         <div className="text-center text-muted-foreground p-8">No readings to display.</div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
