
'use client';

import { useState } from 'react';
import { Download, FileText } from 'lucide-react';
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

type LabResultValue = {
  test: string;
  value: string;
  range: string;
  isNormal: boolean;
};

type LabResult = {
  id: string;
  testName: string;
  date: string;
  status: 'Ready' | 'Pending';
  doctor: string;
  lab: string;
  values: LabResultValue[];
};

const labResults: LabResult[] = [
  {
    id: 'LAB001',
    testName: 'Complete Blood Count (CBC)',
    date: '2024-07-28',
    status: 'Ready',
    doctor: 'Dr. Evelyn Reed',
    lab: 'Bortsie Central Lab',
    values: [
      { test: 'White Blood Cell', value: '7.2', range: '4.5-11.0 K/uL', isNormal: true },
      { test: 'Red Blood Cell', value: '4.8', range: '4.2-5.9 M/uL', isNormal: true },
      { test: 'Hemoglobin', value: '14.1', range: '13.5-17.5 g/dL', isNormal: true },
      { test: 'Platelets', value: '250', range: '150-450 K/uL', isNormal: true },
    ],
  },
  {
    id: 'LAB002',
    testName: 'Lipid Panel',
    date: '2024-07-28',
    status: 'Ready',
    doctor: 'Dr. Evelyn Reed',
    lab: 'Bortsie Central Lab',
    values: [
        { test: 'Total Cholesterol', value: '190', range: '<200 mg/dL', isNormal: true },
        { test: 'Triglycerides', value: '180', range: '<150 mg/dL', isNormal: false },
        { test: 'HDL Cholesterol', value: '45', range: '>40 mg/dL', isNormal: true },
        { test: 'LDL Cholesterol', value: '115', range: '<100 mg/dL', isNormal: false },
    ],
  },
  {
    id: 'LAB003',
    testName: 'Thyroid Panel',
    date: '2024-07-20',
    status: 'Ready',
    doctor: 'Dr. John Doe',
    lab: 'Bortsie Central Lab',
    values: [
        { test: 'TSH', value: '2.5', range: '0.4-4.0 mU/L', isNormal: true },
        { test: 'Free T4', value: '1.2', range: '0.8-1.8 ng/dL', isNormal: true },
    ],
  },
    {
    id: 'LAB004',
    testName: 'Basic Metabolic Panel (BMP)',
    date: '2024-07-15',
    status: 'Ready',
    doctor: 'Dr. John Doe',
    lab: 'Bortsie Central Lab',
    values: [
        { test: 'Glucose', value: '95', range: '70-99 mg/dL', isNormal: true },
        { test: 'Calcium', value: '9.8', range: '8.5-10.2 mg/dL', isNormal: true },
        { test: 'Sodium', value: '140', range: '135-145 mEq/L', isNormal: true },
        { test: 'Potassium', value: '4.1', range: '3.5-5.0 mEq/L', isNormal: true },
    ],
  },
];


function LabResultDetailDialog({ result, isOpen, onOpenChange }: { result: LabResult | null, isOpen: boolean, onOpenChange: (open: boolean) => void }) {
    if (!result) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Lab Result Details
                    </DialogTitle>
                    <DialogDescription>
                        {result.testName} - {result.date}
                    </DialogDescription>
                </DialogHeader>
                <Separator />
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                            <p className="text-muted-foreground">Doctor</p>
                            <p className="font-medium">{result.doctor}</p>
                        </div>
                        <div>
                            <p className="text-muted-foreground">Lab</p>
                            <p className="font-medium">{result.lab}</p>
                        </div>
                    </div>

                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Test</TableHead>
                                    <TableHead>Result</TableHead>
                                    <TableHead className="text-right">Normal Range</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {result.values.map(v => (
                                    <TableRow key={v.test}>
                                        <TableCell className="font-medium">{v.test}</TableCell>
                                        <TableCell>
                                            <span className={!v.isNormal ? 'font-bold text-destructive' : ''}>{v.value}</span>
                                        </TableCell>
                                        <TableCell className="text-right text-muted-foreground">{v.range}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
                 <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function LabResultsPage() {
  const [selectedResult, setSelectedResult] = useState<LabResult | null>(null);

  const handleViewDetails = (result: LabResult) => {
    setSelectedResult(result);
  };

  const handleCloseDialog = () => {
    setSelectedResult(null);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Lab Results</CardTitle>
          <CardDescription>
            View and download your recent lab results.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Test Name</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {labResults.map((result) => (
                <TableRow key={result.id}>
                  <TableCell className="font-medium">{result.testName}</TableCell>
                  <TableCell>{result.date}</TableCell>
                  <TableCell>
                    <Badge variant={result.status === 'Ready' ? 'default' : 'secondary'} className={result.status === 'Ready' ? 'bg-green-600' : ''}>
                        {result.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                      <Button variant="outline" size="sm" onClick={() => handleViewDetails(result)}>
                          View Details
                      </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <LabResultDetailDialog 
        result={selectedResult} 
        isOpen={!!selectedResult}
        onOpenChange={(isOpen) => {
            if (!isOpen) {
                handleCloseDialog();
            }
        }}
      />
    </>
  );
}
