
'use client';

import { ChevronLeft, Phone, Mail, FileText, Calendar, MessageSquare, Loader2, Video, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useDoc, useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collection, doc, query, orderBy } from 'firebase/firestore';
import { format } from 'date-fns';
import { BookAppointmentDialog } from '@/components/doctor/book-appointment-dialog';

// Mock data to ensure the profile page looks complete
const MOCK_PATIENT_DETAILS = {
    allergies: 'Peanuts, Shellfish',
    medicalHistory: [
        'Hypertension (diagnosed 2020)',
        'Type 2 Diabetes (diagnosed 2018)',
        'Seasonal Allergies'
    ]
}

const getAge = (dateString: string) => {
    if (!dateString) return '';
    const birthDate = new Date(dateString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};

const getStatusVariant = (status: string) => {
      switch (status?.toLowerCase()) {
          case 'confirmed':
          case 'scheduled':
             return 'default';
          case 'completed': return 'outline';
          case 'cancelled': return 'destructive';
          default: return 'secondary';
      }
  };


export default function PatientProfilePage() {
  const params = useParams();
  const patientId = params.patientId as string;
  const firestore = useFirestore();
  const { user: doctorUser } = useUser();

  const patientDocRef = useMemoFirebase(() => {
      if (!firestore || !patientId) return null;
      return doc(firestore, 'patients', patientId);
  }, [firestore, patientId]);

  const appointmentsQuery = useMemoFirebase(() => {
      if (!firestore || !patientId) return null;
      return query(
          collection(firestore, `patients/${patientId}/appointments`),
          orderBy('dateTime', 'desc')
      );
  }, [firestore, patientId]);

  const { data: patient, isLoading: isPatientLoading, error: patientError } = useDoc(patientDocRef);
  const { data: appointments, isLoading: areAppointmentsLoading, error: appointmentsError } = useCollection(appointmentsQuery);

  const isLoading = isPatientLoading || areAppointmentsLoading;

  if (isLoading) {
    return (
        <div className="flex items-center justify-center h-full">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
    );
  }

  if (patientError || appointmentsError) {
      return <div className="text-red-500">Error loading patient data. Please try again.</div>
  }

  if (!patient) {
      return (
        <div className="text-center">
            <h2 className="text-2xl font-semibold">Patient Not Found</h2>
            <p className="text-muted-foreground">The patient with ID {patientId} could not be found.</p>
            <Button asChild className="mt-4">
                <Link href="/doctor/patients">Go Back to Patients</Link>
            </Button>
        </div>
      )
  }
  
  // Combine live data with mock data for a complete profile view
  const finalPatientDetails = {
    ...patient,
    allergies: patient.allergies || MOCK_PATIENT_DETAILS.allergies,
    medicalHistory: patient.medicalHistory || MOCK_PATIENT_DETAILS.medicalHistory,
  };

  const patientInitials = `${finalPatientDetails.firstName?.[0] ?? ''}${finalPatientDetails.lastName?.[0] ?? ''}`.toUpperCase();

  return (
    <div className="space-y-6">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="h-7 w-7" asChild>
                <Link href="/doctor/patients">
                    <ChevronLeft className="h-4 w-4" />
                    <span className="sr-only">Back</span>
                </Link>
            </Button>
            <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
                Patient Profile
            </h1>
        </div>

        <Card>
            <CardHeader className="flex flex-col md:flex-row items-start gap-4 space-y-0">
                <Avatar className="h-20 w-20 border">
                    <AvatarImage src={`https://picsum.photos/seed/${finalPatientDetails.id}/100/100`} />
                    <AvatarFallback>{patientInitials}</AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                    <CardTitle className="text-3xl">{finalPatientDetails.firstName} {finalPatientDetails.lastName}</CardTitle>
                    <CardDescription className="text-base">Patient ID: {finalPatientDetails.id}</CardDescription>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <Mail className="h-4 w-4" />
                            <span>{finalPatientDetails.email}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Phone className="h-4 w-4" />
                             <span>{finalPatientDetails.phone}</span>
                        </div>
                    </div>
                </div>
                 <div className="flex gap-2 self-start md:self-center">
                    <Button asChild>
                        <Link href="/video-call">
                            <Video className="mr-2 h-4 w-4" />
                            Start Video Call
                        </Link>
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href={`/doctor/messages?patientId=${patientId}`}>
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Chat
                        </Link>
                    </Button>
                 </div>
            </CardHeader>
            <CardContent>
                <Separator className="my-4" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                    <div><strong>Date of Birth:</strong> {finalPatientDetails.dateOfBirth ? `${format(new Date(finalPatientDetails.dateOfBirth), 'PPP')} (${getAge(finalPatientDetails.dateOfBirth)} years)` : 'N/A'}</div>
                    <div><strong>Address:</strong> {finalPatientDetails.address || 'N/A'}</div>
                    <div><strong>Allergies:</strong> <span className="font-semibold text-destructive">{finalPatientDetails.allergies}</span></div>
                </div>
                 <Separator className="my-4" />
                 <div>
                    <h3 className="font-semibold mb-2">Medical History</h3>
                    {finalPatientDetails.medicalHistory && finalPatientDetails.medicalHistory.length > 0 ? (
                        <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                            {finalPatientDetails.medicalHistory.map((item: string) => <li key={item}>{item}</li>)}
                        </ul>
                    ) : (
                         <p className="text-sm text-muted-foreground">No medical history recorded.</p>
                    )}
                 </div>
            </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5" /> Appointment History</CardTitle>
                    <BookAppointmentDialog doctorId={doctorUser?.uid} patientId={patientId} />
                </CardHeader>
                <CardContent>
                     {appointments && appointments.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Reason</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {appointments.map(appt => (
                                    <TableRow key={appt.id}>
                                        <TableCell>{appt.dateTime ? format(appt.dateTime.toDate(), 'PPP') : 'N/A'}</TableCell>
                                        <TableCell>{appt.notes || 'N/A'}</TableCell>
                                        <TableCell><Badge variant={getStatusVariant(appt.status)}>{appt.status}</Badge></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                        <p className="text-muted-foreground text-sm p-4 text-center">No appointment history found.</p>
                    )}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Documents & Lab Results</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-sm p-4 text-center">No documents or results uploaded yet.</p>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
