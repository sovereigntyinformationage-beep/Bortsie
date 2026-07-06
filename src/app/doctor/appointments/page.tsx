
'use client';

import { MoreHorizontal, User, Video, MessageSquare, Loader2, CalendarX, PlusCircle } from 'lucide-react';
import { useMemo } from 'react';
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, Timestamp } from 'firebase/firestore';

import { Badge } from '@/components/ui/badge';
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { BookAppointmentDialog } from '@/components/doctor/book-appointment-dialog';

// NOTE: In a real-world, scalable application, you would denormalize data
// to avoid client-side joins. Here we are fetching patients separately for simplicity.
function PatientAvatar({ patientId, patientInfo }: { patientId: string, patientInfo?: { firstName: string, lastName: string } }) {
    // This is not efficient, but demonstrates the concept.
    // A better approach would be to have patient data available in the appointment document
    // or through a more optimized query.
    const firestore = useFirestore();
    const patientsQuery = useMemoFirebase(() => {
        if (!firestore || !patientId || patientInfo) return null; // Don't fetch if info is provided
        return query(collection(firestore, "patients"), where("id", "==", patientId));
    }, [firestore, patientId, patientInfo]);
    const { data: patients, isLoading } = useCollection(patientsQuery);

    if (patientInfo) {
        const initials = `${patientInfo.firstName?.[0] ?? ''}${patientInfo.lastName?.[0] ?? ''}`.toUpperCase();
        return (
             <div className="flex items-center gap-3">
                <Avatar>
                    <AvatarImage src={`https://picsum.photos/seed/${patientId}/100/100`} />
                    <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <div className="font-medium">{patientInfo.firstName} {patientInfo.lastName}</div>
            </div>
        )
    }

    if (isLoading || !patients || patients.length === 0) {
        return <Avatar><AvatarFallback>?</AvatarFallback></Avatar>;
    }
    const patient = patients[0];
    const initials = `${patient.firstName?.[0] ?? ''}${patient.lastName?.[0] ?? ''}`.toUpperCase();

    return (
         <div className="flex items-center gap-3">
            <Avatar>
                {/* For this demo, we'll use a placeholder image if no avatar is stored */}
                <AvatarImage src={`https://picsum.photos/seed/${patient.id}/100/100`} />
                <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div className="font-medium">{patient.firstName} {patient.lastName}</div>
        </div>
    )
}

function AppointmentsTable({ appointments }: { appointments: any[] }) {

    const getStatusVariant = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'confirmed': return 'default';
            case 'completed': return 'outline';
            case 'cancelled': return 'destructive';
            default: return 'secondary';
        }
    };

    const getStatusBadge = (status: string) => (
        <Badge variant={getStatusVariant(status)}>{status || 'Unknown'}</Badge>
    );

    return (
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                    <span className="sr-only">Actions</span>
                </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {appointments.map((appt) => (
                <TableRow key={appt.id}>
                    <TableCell>
                        <PatientAvatar patientId={appt.patientId} patientInfo={appt.patientInfo} />
                    </TableCell>
                    <TableCell>
                        {appt.dateTime instanceof Timestamp ? appt.dateTime.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : (appt.dateTime instanceof Date ? appt.dateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Invalid time')}
                    </TableCell>
                    <TableCell>
                        {appt.notes || 'N/A'}
                    </TableCell>
                    <TableCell>
                        {getStatusBadge(appt.status)}
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                        <Button size="sm" variant="outline" asChild>
                            <Link href={`/doctor/patients/${appt.patientId}`}>
                                <User className="h-4 w-4 mr-2" />
                                View History
                            </Link>
                        </Button>
                        {appt.status === 'Confirmed' && (
                        <Button size="sm" variant="outline" asChild>
                            <Link href={`/doctor/messages?patientId=${appt.patientId}`}>
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Start Chat
                            </Link>
                        </Button>
                        )}
                        <Button size="sm" asChild>
                            <Link href="/video-call">
                                <Video className="h-4 w-4 mr-2" />
                                Start Call
                            </Link>
                        </Button>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

function PastAppointmentsTable({ appointments }: { appointments: any[] }) {
    const getStatusVariant = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'completed': return 'outline';
            case 'cancelled': return 'destructive';
            default: return 'secondary';
        }
    };

    const getStatusBadge = (status: string) => (
        <Badge variant={getStatusVariant(status)}>{status || 'Unknown'}</Badge>
    );

    return (
         <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {appointments.map((appt) => (
                <TableRow key={appt.id}>
                    <TableCell>
                        <PatientAvatar patientId={appt.patientId} patientInfo={appt.patientInfo} />
                    </TableCell>
                    <TableCell>
                       {appt.dateTime instanceof Timestamp ? appt.dateTime.toDate().toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : (appt.dateTime instanceof Date ? appt.dateTime.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'Invalid date')}
                    </TableCell>
                    <TableCell>
                        {appt.notes || 'N/A'}
                    </TableCell>
                    <TableCell>
                        {getStatusBadge(appt.status)}
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
            <CalendarX className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No Appointments Found</h3>
            <p className="mt-2 text-sm text-muted-foreground">There are no appointments in this category.</p>
        </div>
    );
}

const getFutureDate = (days: number, hours: number = 0, minutes: number = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hours, minutes, 0, 0);
  return date;
};

const getPastDate = (days: number) => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date;
}


const MOCK_APPOINTMENTS = [
  {
    id: 'mock-appt-1',
    patientId: 'patient1',
    patientInfo: { firstName: 'Alex', lastName: 'Doe' },
    dateTime: Timestamp.fromDate(getFutureDate(1, 14, 30)), // Tomorrow at 2:30 PM
    notes: 'Follow-up Consultation',
    status: 'Confirmed',
  },
  {
    id: 'mock-appt-2',
    patientId: 'patient2',
    patientInfo: { firstName: 'Jane', lastName: 'Smith' },
    dateTime: Timestamp.fromDate(getFutureDate(2, 10, 0)), // 2 days from now at 10:00 AM
    notes: 'Annual Check-up',
    status: 'Confirmed',
  },
  {
    id: 'mock-appt-3',
    patientId: '98765432',
    patientInfo: { firstName: 'Naziru', lastName: 'Mohammed' },
    dateTime: Timestamp.fromDate(getPastDate(2)), // 2 days ago
    notes: 'Lab result review',
    status: 'Completed',
  },
  {
    id: 'mock-appt-4',
    patientId: 'patient1',
    patientInfo: { firstName: 'Alex', lastName: 'Doe' },
    dateTime: Timestamp.fromDate(getPastDate(10)), // 10 days ago
    notes: 'Initial Visit',
    status: 'Completed',
  },
    {
    id: 'mock-appt-5',
    patientId: 'patient2',
    patientInfo: { firstName: 'Jane', lastName: 'Smith' },
    dateTime: Timestamp.fromDate(getPastDate(5)), // 5 days ago
    notes: 'Prescription Refill',
    status: 'Cancelled',
  },
];


export default function DoctorAppointmentsPage() {
    const { user: doctorUser, isUserLoading: isDoctorLoading } = useUser();
    const firestore = useFirestore();

    const appointmentsQuery = useMemoFirebase(() => {
        if (!firestore || !doctorUser) return null;
        // In a real application, querying all appointments and filtering on the client
        // is not scalable. A 'doctorId' field on appointments is required for an
        // efficient query like: query(collection(firestore, "appointments"), where("doctorId", "==", doctorUser.uid))
        // For this demo, we'll fetch all appointments from all patients' subcollections.
        // This is HIGHLY INEFFICIENT and only for demonstration.
        return query(
            collection(firestore, `appointments`), // A top-level 'appointments' collection would be better
            orderBy('dateTime', 'desc')
        );
    }, [firestore, doctorUser]);
    
    // In a real app, you would have a more complex logic to get appointments for a doctor
    // For now, we will use mock data if live data is not available.
    const { data: liveAppointments, isLoading: areAppointmentsLoading, error } = useCollection(appointmentsQuery);

    const appointments = liveAppointments && liveAppointments.length > 0 ? liveAppointments : MOCK_APPOINTMENTS;

    const { upcomingAppointments, pastAppointments } = useMemo(() => {
        if (!appointments) return { upcomingAppointments: [], pastAppointments: [] };
        
        const now = new Date(); // Use JS Date for comparison
        const upcoming = appointments.filter(appt => {
            const apptDate = appt.dateTime instanceof Timestamp ? appt.dateTime.toDate() : appt.dateTime;
            return apptDate >= now;
        });
        const past = appointments.filter(appt => {
            const apptDate = appt.dateTime instanceof Timestamp ? appt.dateTime.toDate() : appt.dateTime;
            return apptDate < now;
        });
        
        return { upcomingAppointments: upcoming, pastAppointments: past };
    }, [appointments]);

    // Use loading state from live data fetch
    const isLoading = areAppointmentsLoading;

    if (error) {
        return <div className="text-red-500">Error loading appointments: {error.message}</div>
    }

    return (
        <>
        <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Appointments</h1>
            <div className="ml-auto">
              <BookAppointmentDialog doctorId={doctorUser?.uid} />
            </div>
        </div>
        <Tabs defaultValue="upcoming">
            <div className="flex items-center">
            <TabsList>
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="past">Past</TabsTrigger>
            </TabsList>
            </div>
            <TabsContent value="upcoming">
            <Card>
                <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>
                    Review and manage your scheduled appointments.
                </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                         <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
                    ) : upcomingAppointments.length > 0 ? (
                        <AppointmentsTable appointments={upcomingAppointments} />
                    ) : (
                        <EmptyState />
                    )}
                </CardContent>
            </Card>
            </TabsContent>
            <TabsContent value="past">
            <Card>
                <CardHeader>
                <CardTitle>Past Appointments</CardTitle>
                <CardDescription>
                    A log of your completed appointments.
                </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
                    ) : pastAppointments.length > 0 ? (
                        <PastAppointmentsTable appointments={pastAppointments} />
                    ) : (
                        <EmptyState />
                    )}
                </CardContent>
            </Card>
            </TabsContent>
        </Tabs>
        </>
    );
}
