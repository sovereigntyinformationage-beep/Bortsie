
'use client';

import {
  CalendarPlus,
  FileText,
  DollarSign,
  ChevronRight,
  Bell,
  Heart,
  Droplets,
  CalendarClock,
} from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

// Mock data - in a real app, this would come from a database
const patient = {
  name: 'Alex Doe',
  initials: 'AD',
};

const nextAppointment = {
    doctor: 'Dr. Evelyn Reed',
    specialty: 'Cardiology',
    date: '2024-08-15T10:30:00', // Using ISO string for easier date manipulation
    location: 'Virtual Consultation',
};

const healthSnapshot = {
    bloodPressure: {
        value: '122/81',
        date: '2024-07-07',
        status: 'Normal',
    },
    bloodGlucose: {
        value: '95',
        unit: 'mg/dL',
        date: '2024-07-04',
        status: 'Good',
    }
}

const quickAccessLinks = [
    { href: '/patient/appointments/book', icon: CalendarPlus, label: 'Book Appointment', description: 'Schedule a new visit' },
    { href: '/patient/lab-results', icon: FileText, label: 'View Lab Results', description: 'Check your latest tests' },
    { href: '/patient/billing', icon: DollarSign, label: 'Pay a Bill', description: 'Settle outstanding balances' },
];

function TimeLeft() {
    // Note: In a real app, you'd want to handle timezones properly.
    // This is a simplified example.
    const now = new Date();
    const apptDate = new Date(nextAppointment.date);
    const diff = apptDate.getTime() - now.getTime();
    
    if (diff <= 0) {
        return <p className="text-sm text-white">This appointment is happening now.</p>;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    return (
        <p className="text-sm text-white">
            {days > 0 ? `${days}d ` : ''}{hours > 0 ? `${hours}h ` : ''}left
        </p>
    );
}

export default function PatientDashboardPage() {
  return (
    <div className="flex-1 space-y-6">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Welcome, {patient.name.split(' ')[0]}!</h1>
                <p className="text-muted-foreground">Here’s a summary of your health dashboard.</p>
            </div>
             <Avatar className="h-12 w-12">
                <AvatarImage src="https://picsum.photos/seed/100/100/100" />
                <AvatarFallback>{patient.initials}</AvatarFallback>
            </Avatar>
        </div>

        {/* Next Appointment Card */}
        <Card className="bg-primary text-primary-foreground">
             <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <CalendarClock className="h-6 w-6" />
                    <span>Your Next Appointment</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <p className="font-bold text-xl">{new Date(nextAppointment.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                    <p className="text-primary-foreground/80">{new Date(nextAppointment.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} with {nextAppointment.doctor} ({nextAppointment.specialty})</p>
                </div>
                <div className="text-right">
                    <TimeLeft />
                </div>
            </CardContent>
            <CardFooter>
                 <Button variant="secondary" asChild className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                    <Link href="/patient/appointments">
                        View Appointment Details
                    </Link>
                </Button>
            </CardFooter>
        </Card>

        {/* Quick Access */}
        <div>
            <h2 className="text-xl font-semibold mb-4">Quick Access</h2>
            <div className="grid gap-4 md:grid-cols-3">
                {quickAccessLinks.map(link => (
                    <Link href={link.href} key={link.href} className="group">
                        <Card className="hover:bg-muted/50 transition-colors h-full">
                            <CardContent className="p-6 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="bg-muted p-3 rounded-full">
                                        <link.icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">{link.label}</p>
                                        <p className="text-sm text-muted-foreground">{link.description}</p>
                                    </div>
                                </div>
                                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>

        {/* Health Snapshot */}
        <div>
            <h2 className="text-xl font-semibold mb-4">Health Snapshot</h2>
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-base font-medium flex items-center gap-2">
                            <Heart className="h-5 w-5 text-red-500" />
                            Blood Pressure
                        </CardTitle>
                        <p className="text-xs text-muted-foreground">
                            {new Date(healthSnapshot.bloodPressure.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">{healthSnapshot.bloodPressure.value} <span className="text-sm font-normal text-muted-foreground">mmHg</span></p>
                        <Badge variant="outline" className={healthSnapshot.bloodPressure.status === 'Normal' ? 'text-green-600 border-green-600' : ''}>
                            {healthSnapshot.bloodPressure.status}
                        </Badge>
                    </CardContent>
                    <CardFooter>
                         <Button asChild size="sm" variant="outline" className="w-full">
                            <Link href="/patient/bp-monitoring">View History</Link>
                        </Button>
                    </CardFooter>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-base font-medium flex items-center gap-2">
                           <Droplets className="h-5 w-5 text-blue-500" />
                           Blood Glucose
                        </CardTitle>
                        <p className="text-xs text-muted-foreground">
                            {new Date(healthSnapshot.bloodGlucose.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">{healthSnapshot.bloodGlucose.value} <span className="text-sm font-normal text-muted-foreground">{healthSnapshot.bloodGlucose.unit}</span></p>
                         <Badge variant="outline" className={healthSnapshot.bloodGlucose.status === 'Good' ? 'text-green-600 border-green-600' : ''}>
                            {healthSnapshot.bloodGlucose.status}
                        </Badge>
                    </CardContent>
                     <CardFooter>
                         <Button asChild size="sm" variant="outline" className="w-full">
                            <Link href="/patient/glucose-monitoring">View History</Link>
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    </div>
  );
}

    

    