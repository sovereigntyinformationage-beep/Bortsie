
'use client';

import { useState } from 'react';
import { MoreHorizontal, PlusCircle, Loader2, Search, User, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { format } from 'date-fns';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AddPatientDialog } from '@/components/doctor/add-patient-dialog';

export default function MyPatientsPage() {
  const firestore = useFirestore();
  const [searchQuery, setSearchQuery] = useState('');

  const patientsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'patients');
  }, [firestore]);

  const { data: patients, isLoading, error } = useCollection(patientsQuery);

  const filteredPatients = patients?.filter(patient =>
    `${patient.firstName} ${patient.lastName}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold md:text-2xl">My Patients</h1>
        <div className="relative ml-auto flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Search by name..."
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
        <div className="flex items-center gap-2">
            <AddPatientDialog />
        </div>
      </div>
        {isLoading ? (
            <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
        ) : error ? (
            <div className="text-red-500 text-center p-8">Error loading patients: {error.message}</div>
        ) : filteredPatients && filteredPatients.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredPatients.map((patient) => (
                <Card key={patient.id}>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Avatar className="h-16 w-16">
                                <AvatarImage src={`https://picsum.photos/seed/${patient.id}/100/100`} />
                                <AvatarFallback>{`${patient.firstName?.[0] ?? ''}${patient.lastName?.[0] ?? ''}`.toUpperCase()}</AvatarFallback>
                            </Avatar>
                             <div>
                                <CardTitle>{patient.firstName} {patient.lastName}</CardTitle>
                                <CardDescription>File No: {patient.fileNumber}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm text-muted-foreground space-y-1">
                            <p><strong>Email:</strong> {patient.email}</p>
                            <p><strong>Phone:</strong> {patient.phone}</p>
                            <p><strong>Added:</strong> {patient.dateAdded ? format(new Date(patient.dateAdded), 'PPP') : 'N/A'}</p>
                        </div>
                    </CardContent>
                    <CardFooter className="flex gap-2">
                        <Button asChild size="sm" className="flex-1">
                             <Link href={`/doctor/patients/${patient.id}`}>
                                <User className="mr-2 h-4 w-4" />
                                View Profile
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="sm" className="flex-1">
                            <Link href="/doctor/messages">
                                <MessageSquare className="mr-2 h-4 w-4" />
                                Chat
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
            </div>
        ) : (
            <EmptyState />
        )}
    </>
  );
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
            <User className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No Patients Found</h3>
            <p className="mt-2 text-sm text-muted-foreground">Get started by adding your first patient.</p>
            <div className="mt-6">
                 <AddPatientDialog />
            </div>
        </div>
    );
}
