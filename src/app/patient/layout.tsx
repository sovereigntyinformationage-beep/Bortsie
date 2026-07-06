
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  Calendar,
  Home,
  Menu,
  MessageSquare,
  FileText,
  CreditCard,
  Settings,
  HeartPulse,
  Droplets,
  LogOut,
  User,
} from 'lucide-react';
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const navLinks = [
    { href: '/patient/dashboard', icon: Home, label: 'Dashboard' },
    { href: '/patient/appointments', icon: Calendar, label: 'Appointments', badge: '2' },
    { href: '/patient/messages', icon: MessageSquare, label: 'Messages', badge: '5' },
    { href: '/patient/lab-results', icon: FileText, label: 'Lab Results' },
    { href: '/patient/billing', icon: CreditCard, label: 'Billing' },
    { href: '/patient/bp-monitoring', icon: HeartPulse, label: 'BP Monitoring' },
    { href: '/patient/glucose-monitoring', icon: Droplets, label: 'Glucose Monitoring' },
];

function NavContent() {
  const pathname = usePathname();
  return (
    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
      {navLinks.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
            pathname.startsWith(link.href) && "bg-muted text-primary"
          )}
        >
          <link.icon className="h-4 w-4" />
          {link.label}
          {link.badge && (
            <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
              {link.badge}
            </Badge>
          )}
        </Link>
      ))}
    </nav>
  )
}

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <span className="font-semibold text-lg">Patient Portal</span>
          </div>
          <div className="flex-1">
            <NavContent />
          </div>
           <div className="mt-auto p-4">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
               <Link
                  href="/patient/settings"
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                    pathname.startsWith('/patient/settings') && "bg-muted text-primary"
                  )}
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
         <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="shrink-0 md:hidden"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col">
                <SheetHeader className="mb-4">
                    <SheetTitle>
                        <Logo />
                    </SheetTitle>
                    <SheetDescription>
                        Navigate through your patient portal.
                    </SheetDescription>
                </SheetHeader>
                <NavContent />
                <div className="mt-auto p-4">
                  <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                    <Link
                        href="/patient/settings"
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                          pathname.startsWith('/patient/settings') && "bg-muted text-primary"
                        )}
                      >
                        <Settings className="h-4 w-4" />
                        Settings
                      </Link>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
            <div className="flex-1 md:hidden">
                <Logo />
            </div>
            <div className="flex-1" />
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" className="relative h-8 w-8">
                        <Bell className="h-4 w-4" />
                        <Badge className="absolute -top-1 -right-1 h-4 w-4 justify-center p-0 text-xs bg-blue-500 text-white">3</Badge>
                        <span className="sr-only">Toggle notifications</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                    <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <div className="flex flex-col">
                        <p className="font-semibold">Appointment Confirmed</p>
                        <p className="text-sm text-muted-foreground">Your appointment with Dr. Reed is confirmed for Aug 15.</p>
                      </div>
                    </DropdownMenuItem>
                     <DropdownMenuItem>
                      <div className="flex flex-col">
                        <p className="font-semibold">New Message</p>
                        <p className="text-sm text-muted-foreground">Dr. Chen sent you a new message.</p>
                      </div>
                    </DropdownMenuItem>
                     <DropdownMenuItem>
                      <div className="flex flex-col">
                        <p className="font-semibold">Lab Results Ready</p>
                        <p className="text-sm text-muted-foreground">Your recent lab results are now available.</p>
                      </div>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full">
                  <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/100/100/100" />
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                  <span className="sr-only">Toggle user menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Alex Doe</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/patient/dashboard"><User className="mr-2 h-4 w-4" />Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/patient/settings"><Settings className="mr-2 h-4 w-4" />Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
         </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
            {children}
        </main>
      </div>
    </div>
  );
}
