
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
import { Textarea } from "@/components/ui/textarea";

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-lg font-semibold md:text-2xl">Settings</h1>
                <p className="text-sm text-muted-foreground">
                    Manage your account settings, profile information, and notification preferences.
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
                            <Input id="first-name" defaultValue="Alex" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="last-name">Last Name</Label>
                            <Input id="last-name" defaultValue="Doe" />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" defaultValue="alex.doe@example.com" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <Input id="address" defaultValue="123 Health St, Wellness City" />
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>Save Changes</Button>
                </CardFooter>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Login & Security</CardTitle>
                    <CardDescription>Change your PIN to secure your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="current-pin">Current PIN</Label>
                        <Input id="current-pin" type="password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="new-pin">New PIN</Label>
                        <Input id="new-pin" type="password" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="confirm-pin">Confirm New PIN</Label>
                        <Input id="confirm-pin" type="password" />
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>Update PIN</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Allergies</CardTitle>
                    <CardDescription>List any allergies you have. Please separate each with a comma.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea
                        placeholder="e.g., Peanuts, Penicillin, Pollen"
                        defaultValue="Peanuts, Shellfish"
                    />
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>Save Allergies</Button>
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
                            <Label htmlFor="appointment-reminders" className="font-medium">Appointment Reminders</Label>
                            <p className="text-xs text-muted-foreground">Receive reminders for your upcoming appointments.</p>
                        </div>
                        <Switch id="appointment-reminders" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-md border">
                        <div>
                            <Label htmlFor="lab-results" className="font-medium">Lab Results Ready</Label>
                            <p className="text-xs text-muted-foreground">Get notified when your lab results are available.</p>
                        </div>
                        <Switch id="lab-results" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between p-4 rounded-md border">
                        <div>
                            <Label htmlFor="billing-alerts" className="font-medium">Billing Alerts</Label>
                            <p className="text-xs text-muted-foreground">Receive notifications for new bills and payment confirmations.</p>
                        </div>
                        <Switch id="billing-alerts" />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-md border">
                        <div>
                            <Label htmlFor="promotional-emails" className="font-medium">Promotional Emails</Label>
                            <p className="text-xs text-muted-foreground">Receive news, updates, and health tips from Bortsie Clinic.</p>
                        </div>
                        <Switch id="promotional-emails" />
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>Save Preferences</Button>
                </CardFooter>
            </Card>
        </div>
    )
}
