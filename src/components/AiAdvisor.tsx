"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AiAdvisorSchema, type AiAdvisorFormValues } from '@/lib/types';
import { getAiSuggestions } from '@/app/actions';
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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { SuggestOptimalFdPeriodsOutput } from '@/ai/flows/suggest-optimal-fd-periods';


export default function AiAdvisor() {
  const [isPending, startTransition] = useTransition();
  const [suggestion, setSuggestion] = useState<SuggestOptimalFdPeriodsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<AiAdvisorFormValues>({
    resolver: zodResolver(AiAdvisorSchema),
    defaultValues: {
      fdAmount: 100000,
      currentInterestRate: 5,
    },
  });

  function onSubmit(values: AiAdvisorFormValues) {
    startTransition(async () => {
      setSuggestion(null);
      const result = await getAiSuggestions(values);
      if (result.success && result.data) {
        setSuggestion(result.data);
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Lightbulb className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline">AI Financial Advisor</CardTitle>
        </div>
        <CardDescription>
          Get AI-powered suggestions for optimal FD investment periods based on current rates.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="fdAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total FD Amount ($)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 100000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentInterestRate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Annual Interest Rate (%)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 5" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Lightbulb className="mr-2 h-4 w-4" />
              )}
              Get Suggestions
            </Button>
          </CardFooter>
        </form>
      </Form>
      
      {isPending && (
          <div className="p-6 pt-0">
              <div className="space-y-2 p-4 border border-dashed rounded-lg">
                  <Loader2 className="h-6 w-6 animate-spin text-primary mx-auto" />
                  <p className="text-center text-sm text-muted-foreground">AI is analyzing... please wait.</p>
              </div>
          </div>
      )}

      {suggestion && (
        <CardContent className="animate-in fade-in-50 duration-500">
          <Alert>
            <AlertTitle className="font-bold">Optimal FD Periods</AlertTitle>
            <AlertDescription className="prose prose-sm max-w-none">
              <p>{suggestion.optimalFdPeriods}</p>
            </AlertDescription>
          </Alert>
          <Alert className="mt-4">
            <AlertTitle className="font-bold">Analysis</AlertTitle>
            <AlertDescription className="prose prose-sm max-w-none">
             <p>{suggestion.analysis}</p>
            </AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  );
}
