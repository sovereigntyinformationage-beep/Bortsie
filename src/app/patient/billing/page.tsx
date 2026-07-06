
'use client';

import { useState } from 'react';
import { DollarSign, CreditCard, X, ShieldCheck, Smartphone, Printer, Download } from 'lucide-react';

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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Logo } from '@/components/logo';

type Bill = {
    id: string;
    issueDate: string;
    dueDate: string;
    amount: number;
    status: 'Due' | 'Paid' | 'Overdue';
    service: string;
    patientName: string;
    patientAddress: string;
}

const bills: Bill[] = [
    {
        id: 'BILL-001',
        issueDate: '2024-07-20',
        dueDate: '2024-08-20',
        amount: 250.00,
        status: 'Due',
        service: 'Cardiology Consultation',
        patientName: 'Alex Doe',
        patientAddress: '123 Health St, Wellness City'
    },
    {
        id: 'BILL-002',
        issueDate: '2024-07-15',
        dueDate: '2024-08-15',
        amount: 75.50,
        status: 'Paid',
        service: 'Lab Work - CBC',
        patientName: 'Alex Doe',
        patientAddress: '123 Health St, Wellness City'
    },
    {
        id: 'BILL-003',
        issueDate: '2024-06-10',
        dueDate: '2024-07-10',
        amount: 150.00,
        status: 'Paid',
        service: 'Dermatology Follow-up',
        patientName: 'Alex Doe',
        patientAddress: '123 Health St, Wellness City'
    },
     {
        id: 'BILL-004',
        issueDate: '2024-05-05',
        dueDate: '2024-06-05',
        amount: 500.00,
        status: 'Overdue',
        service: 'Annual Physical Exam',
        patientName: 'Alex Doe',
        patientAddress: '123 Health St, Wellness City'
    }
]

const paymentHistory = [
    {
        transactionId: 'TRN-A0B1C2',
        date: '2024-07-18',
        amount: 75.50,
        method: 'Credit Card (**** 1234)',
        status: 'Completed'
    },
     {
        transactionId: 'TRN-D3E4F5',
        date: '2024-06-12',
        amount: 150.00,
        method: 'Apple Pay',
        status: 'Completed'
    },
]


function PaymentDialog({ bill, isOpen, onOpenChange }: { bill: Bill | null, isOpen: boolean, onOpenChange: (open: boolean) => void }) {
    if (!bill) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Pay Bill: {bill.id}</DialogTitle>
                    <DialogDescription>
                        You are paying for: {bill.service}
                    </DialogDescription>
                </DialogHeader>
                <Separator />
                <div className="py-4 space-y-4">
                     <div className="flex justify-between items-center font-semibold text-lg">
                        <span>Total Amount Due:</span>
                        <span>GH₵{bill.amount.toFixed(2)}</span>
                    </div>
                    <Tabs defaultValue="credit-card" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="credit-card"><CreditCard className="mr-2 h-4 w-4" /> Credit Card</TabsTrigger>
                            <TabsTrigger value="mobile-money"><Smartphone className="mr-2 h-4 w-4" /> Mobile Money</TabsTrigger>
                        </TabsList>
                        <TabsContent value="credit-card" className="pt-4">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="card-number">Card Number</Label>
                                    <Input id="card-number" placeholder="**** **** **** 1234" />
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="expiry">Expiry</Label>
                                        <Input id="expiry" placeholder="MM/YY" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="cvc">CVC</Label>
                                        <Input id="cvc" placeholder="123" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="zip">ZIP</Label>
                                        <Input id="zip" placeholder="90210" />
                                    </div>
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="mobile-money" className="pt-4">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="network">Mobile Network</Label>
                                    <Select>
                                        <SelectTrigger id="network">
                                            <SelectValue placeholder="Select a network" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="mtn">MTN Mobile Money</SelectItem>
                                            <SelectItem value="vodafone">Vodafone Cash</SelectItem>
                                            <SelectItem value="airteltigo">AirtelTigo Money</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="phone-number">Phone Number</Label>
                                    <Input id="phone-number" placeholder="024 123 4567" />
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
                <DialogFooter className="sm:justify-between items-center gap-4">
                    <div className="flex items-center text-xs text-muted-foreground gap-1">
                        <ShieldCheck className="h-4 w-4 text-green-600" />
                        <span>Secure payment processing</span>
                    </div>
                     <Button type="submit" size="lg">
                         Pay GH₵{bill.amount.toFixed(2)}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

function InvoiceDialog({ bill, isOpen, onOpenChange }: { bill: Bill | null, isOpen: boolean, onOpenChange: (open: boolean) => void }) {
    if (!bill) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Invoice Details</DialogTitle>
                    <DialogDescription>
                        Review the details for bill {bill.id}.
                    </DialogDescription>
                </DialogHeader>
                <Separator />
                <div className="p-6" id="invoice-content">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <Logo />
                            <p className="text-muted-foreground text-sm mt-2">Fizoo Street 1, Madina Estate, Accra Ghana</p>
                        </div>
                        <div className="text-right">
                            <h2 className="text-2xl font-bold uppercase text-gray-800">Invoice</h2>
                            <p className="text-sm text-muted-foreground"># {bill.id}</p>
                            <div className="mt-1">
                                <Badge variant="secondary" className="bg-green-100 text-green-800 font-semibold">{bill.status}</Badge>
                            </div>
                        </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 mb-8 text-sm">
                        <div>
                            <p className="font-semibold mb-1">Billed To:</p>
                            <p>{bill.patientName}</p>
                            <p>{bill.patientAddress}</p>
                        </div>
                        <div className="text-right">
                            <p className="font-semibold">Issue Date: <span className="font-normal">{bill.issueDate}</span></p>
                            <p className="font-semibold">Due Date: <span className="font-normal">{bill.dueDate}</span></p>
                        </div>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>{bill.service}</TableCell>
                                <TableCell className="text-right">GH₵{bill.amount.toFixed(2)}</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>

                    <div className="flex justify-end mt-8">
                        <div className="w-full max-w-xs space-y-2 text-right">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>GH₵{bill.amount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Taxes</span>
                                <span>GH₵0.00</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>GH₵{bill.amount.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <DialogFooter className="justify-end gap-2">
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
                    <Button><Printer className="mr-2 h-4 w-4" /> Print</Button>
                    <Button><Download className="mr-2 h-4 w-4" /> Download</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function BillingPage() {
  const [billForPayment, setBillForPayment] = useState<Bill | null>(null);
  const [billForInvoice, setBillForInvoice] = useState<Bill | null>(null);

  const handlePayNow = (bill: Bill) => {
    setBillForPayment(bill);
  };

  const handleViewInvoice = (bill: Bill) => {
    setBillForInvoice(bill);
  };

  const handleClosePaymentDialog = () => {
    setBillForPayment(null);
  };

  const handleCloseInvoiceDialog = () => {
    setBillForInvoice(null);
  };

  return (
    <>
      <div className="flex items-center mb-4">
        <h1 className="text-lg font-semibold md:text-2xl">Billing & Payments</h1>
      </div>
      <Tabs defaultValue="bills">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="bills">
                <DollarSign className="mr-2 h-4 w-4" />
                Current Bills
            </TabsTrigger>
            <TabsTrigger value="history">
                <CreditCard className="mr-2 h-4 w-4" />
                Payment History
            </TabsTrigger>
        </TabsList>
        <TabsContent value="bills">
          <Card>
            <CardHeader>
              <CardTitle>Your Bills</CardTitle>
              <CardDescription>
                Here is a list of your recent bills. You can pay outstanding balances here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bill ID</TableHead>
                    <TableHead className="hidden sm:table-cell">Service</TableHead>
                    <TableHead className="hidden sm:table-cell">Due Date</TableHead>
                    <TableHead className="hidden md:table-cell">Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bills.map((bill) => (
                    <TableRow key={bill.id} className={bill.status === 'Overdue' ? 'bg-destructive/10' : ''}>
                      <TableCell>
                        <div className="font-medium">{bill.id}</div>
                        <div className="text-sm text-muted-foreground md:hidden">{bill.dueDate}</div>
                      </TableCell>
                       <TableCell className="hidden sm:table-cell">{bill.service}</TableCell>
                      <TableCell className="hidden sm:table-cell">{bill.dueDate}</TableCell>
                      <TableCell className="hidden md:table-cell">
                        <Badge 
                            variant={bill.status === 'Paid' ? 'secondary' : bill.status === 'Overdue' ? 'destructive' : 'default'}
                            className={bill.status === 'Due' ? 'bg-yellow-500 text-white' : ''}
                        >
                            {bill.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">GH₵{bill.amount.toFixed(2)}</TableCell>
                      <TableCell className="text-right">
                          {bill.status !== 'Paid' ? (
                            <Button size="sm" onClick={() => handlePayNow(bill)}>Pay Now</Button>
                          ) : (
                            <Button variant="outline" size="sm" onClick={() => handleViewInvoice(bill)}>View Invoice</Button>
                          )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="history">
           <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>
                A record of all your past payments.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paymentHistory.map((payment) => (
                    <TableRow key={payment.transactionId}>
                      <TableCell className="font-medium">{payment.transactionId}</TableCell>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell className="hidden sm:table-cell">{payment.method}</TableCell>
                       <TableCell>
                        <Badge variant="secondary" className="bg-green-100 text-green-800">{payment.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">GH₵{payment.amount.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <PaymentDialog 
        bill={billForPayment}
        isOpen={!!billForPayment}
        onOpenChange={(isOpen) => !isOpen && handleClosePaymentDialog()}
      />

      <InvoiceDialog
        bill={billForInvoice}
        isOpen={!!billForInvoice}
        onOpenChange={(isOpen) => !isOpen && handleCloseInvoiceDialog()}
      />
    </>
  );
}
