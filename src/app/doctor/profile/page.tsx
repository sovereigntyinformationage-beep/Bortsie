
'use client';

import { Button } from "@/components/ui/button";
import { 
    Card, 
    CardContent, 
    CardDescription, 
    CardHeader, 
    CardTitle,
    CardFooter
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

// In a real app, you would fetch this data using useUser and useDoc
const mockDoctor = {
    firstName: "Bortsie",
    lastName: "Alfred",
    email: "bortsie.alfred@bortsie.com",
    phone: "555-111-2222",
    speciality: "General Practice",
};

export default function DoctorProfilePage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-lg font-semibold md:text-2xl">My Profile</h1>
                <p className="text-sm text-muted-foreground">
                    Manage your account settings and preferences.
                </p>
            </div>
            <Separator />
            <Card>
                <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>Update your personal details here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="first-name">First Name</Label>
                            <Input id="first-name" defaultValue={mockDoctor.firstName} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="last-name">Last Name</Label>
                            <Input id="last-name" defaultValue={mockDoctor.lastName} />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" defaultValue={mockDoctor.email} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" defaultValue={mockDoctor.phone} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="speciality">Speciality</Label>
                        <Input id="speciality" defaultValue={mockDoctor.speciality} />
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>Save Changes</Button>
                </CardFooter>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Login & Security</CardTitle>
                    <CardDescription>Change your password to secure your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input id="confirm-password" type="password" />
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>Update Password</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Notification Settings</CardTitle>
                    <CardDescription>Choose how you want to be notified.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-md border">
                        <div>
                            <Label htmlFor="new-patient" className="font-medium">New Patient Assigned</Label>
                            <p className="text-xs text-muted-foreground">Notify me when a new patient is added to my roster.</p>
                        </div>
                        <Switch id="new-patient" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-md border">
                        <div>
                            <Label htmlFor="appointment-cancellations" className="font-medium">Appointment Cancellations</Label>
                            <p className="text-xs text-muted-foreground">Get notified when a patient cancels an appointment.</p>
                        </div>
                        <Switch id="appointment-cancellations" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between p-4 rounded-md border">
                        <div>
                            <Label htmlFor="new-messages" className="font-medium">New Messages</Label>
                            <p className="text-xs text-muted-foreground">Receive alerts for new messages from patients.</p>
                        </div>
                        <Switch id="new-messages" defaultChecked />
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>Save Preferences</Button>
                </CardFooter>
            </Card>
        </div>
    )
}
