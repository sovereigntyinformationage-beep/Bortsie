
'use client';

import { useState } from 'react';
import { PlusCircle, Calendar, XCircle, CalendarClock, MessageSquare, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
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
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Calendar as CalendarPicker } from '@/components/ui/calendar';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type Appointment = {
    id: string;
    doctor: string;
    specialty: string;
    avatar: string;
    initials: string;
    date: string;
    time: string;
    status: 'Scheduled' | 'Completed';
    type: 'Virtual' | 'In-Person';
}

const upcomingAppointments: Appointment[] = [
  {
    id: 'APT001',
    doctor: 'Dr. Evelyn Reed',
    specialty: 'Cardiology',
    avatar: 'https://picsum.photos/seed/doc1/100/100',
    initials: 'ER',
    date: '2024-08-15',
    time: '10:30 AM',
    status: 'Scheduled',
    type: 'Virtual',
  },
  {
    id: 'APT002',
    doctor: 'Dr. Samuel Chen',
    specialty: 'Dermatology',
    avatar: 'https://picsum.photos/seed/doc3/100/100',
    initials: 'SC',
    date: '2024-08-22',
    time: '02:00 PM',
    status: 'Scheduled',
    type: 'In-Person',
  },
];

const pastAppointments = [
    {
        id: 'APT003',
        doctor: 'Dr. John Doe',
        specialty: 'General Practice',
        date: '2024-07-10',
        time: '09:00 AM',
        status: 'Completed',
    }
]

function RescheduleDialog({ appointment, isOpen, onOpenChange }: { appointment: Appointment | null, isOpen: boolean, onOpenChange: (open: boolean) => void }) {
    const [date, setDate] = useState<Date | undefined>();
    const { toast } = useToast();

    const handleReschedule = () => {
        if (appointment && date) {
            toast({
                title: "Appointment Rescheduled",
                description: `Your appointment with ${appointment.doctor} has been moved to ${format(date, "PPP")}.`,
            });
            onOpenChange(false);
            setDate(undefined);
        } else {
             toast({
                variant: "destructive",
                title: "No Date Selected",
                description: "Please select a new date for your appointment.",
            });
        }
    };

    if (!appointment) return null;
    
    return (
        <Dialog open={isOpen} onOpenChange={(open) => { onOpenChange(open); if(!open) setDate(undefined); }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Reschedule Appointment</DialogTitle>
                    <DialogDescription>
                        Select a new date for your appointment with {appointment.doctor}.
                        Your current appointment is on {format(new Date(appointment.date), "PPP")} at {appointment.time}.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex justify-center py-4">
                    <CalendarPicker
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) =>
                            date < new Date() || date < new Date("1900-01-01")
                        }
                        className="rounded-md border"
                    />
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleReschedule}>Confirm Reschedule</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function AppointmentsPage() {
  const [appointmentToReschedule, setAppointmentToReschedule] = useState<Appointment | null>(null);

  const handleRescheduleClick = (appointment: Appointment) => {
    setAppointmentToReschedule(appointment);
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Appointments</h1>
        <div className="ml-auto flex items-center gap-2">
            <Button size="sm" className="h-8 gap-1" asChild>
                <Link href="/patient/appointments/book">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Book New Appointment
                    </span>
                </Link>
            </Button>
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
                Manage your future appointments. You can reschedule or cancel them.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {upcomingAppointments.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {upcomingAppointments.map((appt) => (
                    <Card key={appt.id} className="flex flex-col">
                        <CardHeader className="flex flex-row items-center gap-4">
                             <Avatar className="h-12 w-12">
                                <AvatarImage src={appt.avatar} />
                                <AvatarFallback>{appt.initials}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-bold">{appt.doctor}</p>
                                <p className="text-sm text-muted-foreground">{appt.specialty}</p>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-4">
                            <Separator />
                            <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-2">
                                    <CalendarClock className="h-4 w-4 text-muted-foreground" />
                                    <span>{new Date(appt.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                     <Badge variant="outline">{appt.time}</Badge>
                                     <Badge variant={appt.type === 'Virtual' ? 'default' : 'secondary'}>{appt.type}</Badge>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex gap-2">
                            <Button variant="outline" size="sm" className="w-full" onClick={() => handleRescheduleClick(appt)}>
                                <Calendar className="mr-2 h-4 w-4" /> Reschedule
                            </Button>
                            <Button variant="destructive" size="sm" className="w-full">
                                <XCircle className="mr-2 h-4 w-4" /> Cancel
                            </Button>
                        </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
                    <Calendar className="h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-semibold">No Upcoming Appointments</h3>
                    <p className="mt-2 text-sm text-muted-foreground">You don't have any appointments scheduled.</p>
                    <Button size="sm" className="mt-4" asChild>
                        <Link href="/patient/appointments/book">Book an Appointment</Link>
                    </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="past">
           <Card>
            <CardHeader>
              <CardTitle>Past Appointments</CardTitle>
              <CardDescription>
                Review your appointment history.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pastAppointments.map((appt) => (
                    <TableRow key={appt.id}>
                      <TableCell>
                        <div className="font-medium">{appt.doctor}</div>
                        <div className="text-sm text-muted-foreground">{appt.specialty}</div>
                      </TableCell>
                      <TableCell>
                        {appt.date} at {appt.time}
                      </TableCell>
                       <TableCell>
                        <Badge variant="secondary">{appt.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <RescheduleDialog 
        appointment={appointmentToReschedule}
        isOpen={!!appointmentToReschedule}
        onOpenChange={(isOpen) => {
            if (!isOpen) {
                setAppointmentToReschedule(null);
            }
        }}
      />
    </div>
  );
}
