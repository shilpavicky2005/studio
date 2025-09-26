"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FdCalculatorSchema, type FdCalculatorFormValues } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BarChart, Calculator, TrendingUp, RotateCcw, XCircle } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

interface CalculationResult {
  maturityAmount: number;
  principal: number;
  totalInterest: number;
}

const compoundingOptions = [
  { value: '12', label: 'Monthly' },
  { value: '4', label: 'Quarterly' },
  { value: '2', label: 'Half-Yearly' },
  { value: '1', label: 'Annually' },
];

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))'];

const defaultValues = {
  principal: 100000,
  rate: 5,
  years: 5,
  compoundingFrequency: '4',
};

export default function FdCalculator() {
  const [result, setResult] = useState<CalculationResult | null>(null);

  const form = useForm<FdCalculatorFormValues>({
    resolver: zodResolver(FdCalculatorSchema),
    defaultValues,
  });

  function onSubmit(values: FdCalculatorFormValues) {
    const { principal, rate, years, compoundingFrequency } = values;
    const n = parseInt(compoundingFrequency);
    const r = rate / 100;
    const t = years;
    const p = principal;

    const maturityAmount = p * Math.pow(1 + r / n, n * t);
    const totalInterest = maturityAmount - p;

    setResult({
      maturityAmount,
      principal: p,
      totalInterest,
    });
  }

  function handleReset() {
    form.reset(defaultValues);
    setResult(null);
  }
  
  const pieChartData = result ? [
    { name: 'Principal', value: result.principal },
    { name: 'Interest', value: result.totalInterest },
  ] : [];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Calculator className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">FD Maturity Calculator</CardTitle>
          </div>
          <CardDescription>
            Calculate the maturity value of your Fixed Deposit investment.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="principal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Principal Amount ($)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 100000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="rate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Annual Interest Rate (%)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="years"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Investment Period (Years)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="compoundingFrequency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Compounding Frequency</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {compoundingOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex-wrap gap-2">
              <Button type="submit" className="w-full sm:w-auto">
                <BarChart className="mr-2 h-4 w-4" /> Calculate Maturity
              </Button>
              <Button type="button" variant="outline" onClick={handleReset} className="w-full sm:w-auto">
                <RotateCcw className="mr-2 h-4 w-4" /> Reset
              </Button>
              <Button type="button" variant="destructive" onClick={handleReset} className="w-full sm:w-auto">
                <XCircle className="mr-2 h-4 w-4" /> Clear
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {result && (
        <Card className="animate-in fade-in-50 duration-500">
          <CardHeader>
            <div className="flex items-center gap-3">
              <TrendingUp className="h-6 w-6 text-primary" />
              <CardTitle className="font-headline">Calculation Results</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4">
              <div className="p-4 bg-background rounded-lg">
                <p className="text-sm text-muted-foreground">Maturity Amount</p>
                <p className="text-3xl font-bold text-primary">
                  ${result.maturityAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="p-4 bg-background rounded-lg">
                <p className="text-sm text-muted-foreground">Principal Amount</p>
                <p className="text-xl font-semibold">
                  ${result.principal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="p-4 bg-background rounded-lg">
                <p className="text-sm text-muted-foreground">Total Interest Earned</p>
                <p className="text-xl font-semibold text-accent-foreground" style={{color: 'hsl(var(--chart-2))'}}>
                  ${result.totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => `$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      borderColor: 'hsl(var(--border))',
                      borderRadius: 'var(--radius)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 text-sm mt-2">
                  <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{backgroundColor: 'hsl(var(--chart-1))'}}/>
                      <span>Principal</span>
                  </div>
                  <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{backgroundColor: 'hsl(var(--chart-2))'}}/>
                      <span>Interest</span>
                  </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
