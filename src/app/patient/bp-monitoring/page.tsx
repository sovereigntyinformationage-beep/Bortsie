
'use client';

import { useState } from 'react';
import { PlusCircle, LineChart } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  ComposedChart
} from 'recharts';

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

const bpData = [
  { date: '2024-07-01', systolic: 120, diastolic: 80, pulse: 70 },
  { date: '2024-07-02', systolic: 122, diastolic: 81, pulse: 72 },
  { date: '2024-07-03', systolic: 118, diastolic: 79, pulse: 68 },
  { date: '2024-07-04', systolic: 125, diastolic: 82, pulse: 75 },
  { date: '2024-07-05', systolic: 123, diastolic: 80, pulse: 71 },
  { date: '2024-07-06', systolic: 128, diastolic: 85, pulse: 78 },
  { date: '2024-07-07', systolic: 121, diastolic: 78, pulse: 70 },
];

const chartConfig = {
  systolic: {
    label: 'Systolic',
    color: 'hsl(var(--chart-2))',
  },
  diastolic: {
    label: 'Diastolic',
    color: 'hsl(var(--chart-1))',
  },
  pulse: {
    label: 'Pulse',
    color: 'hsl(var(--chart-3))',
  }
};

export default function BpMonitoringPage() {

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    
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

    return (
        <div className="space-y-6">
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl">Blood Pressure Monitoring</h1>
                <div className="ml-auto">
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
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
                                <DialogTitle>Add New BP Reading</DialogTitle>
                                <DialogDescription>
                                    Enter your systolic, diastolic, and pulse measurements.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="systolic" className="text-right">
                                        Systolic
                                    </Label>
                                    <Input id="systolic" type="number" className="col-span-3" placeholder="e.g., 120" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="diastolic" className="text-right">
                                        Diastolic
                                    </Label>
                                    <Input id="diastolic" type="number" className="col-span-3" placeholder="e.g., 80" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="pulse" className="text-right">
                                        Pulse
                                    </Label>
                                    <Input id="pulse" type="number" className="col-span-3" placeholder="e.g., 70" />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit" onClick={() => setIsDialogOpen(false)}>Save Reading</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>BP Trends</CardTitle>
                    <CardDescription>Your blood pressure readings over the last 7 days.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[300px] w-full">
                         <ComposedChart data={bpData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" tickFormatter={(value) => formatChartDate(value)} />
                            <YAxis />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    borderColor: 'hsl(var(--border))',
                                }}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="systolic" stroke={chartConfig.systolic.color} strokeWidth={2} name="Systolic (mmHg)" />
                            <Line type="monotone" dataKey="diastolic" stroke={chartConfig.diastolic.color} strokeWidth={2} name="Diastolic (mmHg)" />
                             <Line type="monotone" dataKey="pulse" stroke={chartConfig.pulse.color} strokeWidth={2} name="Pulse (BPM)" />
                        </ComposedChart>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Readings</CardTitle>
                    <CardDescription>A log of your most recent blood pressure measurements.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Systolic (mmHg)</TableHead>
                                <TableHead>Diastolic (mmHg)</TableHead>
                                <TableHead>Pulse (BPM)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {bpData.slice().reverse().map((reading) => (
                                <TableRow key={reading.date}>
                                    <TableCell>{formatDate(reading.date)}</TableCell>
                                    <TableCell>{reading.systolic}</TableCell>
                                    <TableCell>{reading.diastolic}</TableCell>
                                    <TableCell>{reading.pulse}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
