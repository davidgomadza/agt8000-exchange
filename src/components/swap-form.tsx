'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRightLeft, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { estimateNetworkFees } from '@/ai/flows/estimate-network-fees';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { EXCHANGE_RATES, TOKENS } from '@/lib/constants';
import type { Balance, SwapExecution, SwapQuote } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';
import { TokenIcon } from './token-icon';

const swapFormSchema = z
  .object({
    fromAmount: z.coerce.number().positive({ message: 'Enter an amount' }),
    fromToken: z.string({ required_error: 'Select a token' }),
    toToken: z.string({ required_error: 'Select a token' }),
  })
  .refine(data => data.fromToken !== data.toToken, {
    message: 'Tokens cannot be the same',
    path: ['toToken'],
  });

type SwapFormValues = z.infer<typeof swapFormSchema>;

interface SwapFormProps {
  balances: Balance;
  onExecuteSwap: (swap: SwapExecution) => void;
}

const QUOTE_EXPIRATION_MS = 30000; // 30 seconds

export function SwapForm({ balances, onExecuteSwap }: SwapFormProps) {
  const [quote, setQuote] = useState<SwapQuote | null>(null);
  const [isFetchingQuote, setIsFetchingQuote] = useState(false);
  const { toast } = useToast();

  const form = useForm<SwapFormValues>({
    resolver: zodResolver(swapFormSchema),
    mode: 'onChange',
    defaultValues: {
      fromAmount: 0,
      fromToken: 'BTC',
      toToken: 'AGT',
    },
  });

  const { fromAmount, fromToken, toToken } = form.watch();

  const handleSwapTokens = () => {
    form.setValue('fromToken', toToken, { shouldValidate: true });
    form.setValue('toToken', fromToken, { shouldValidate: true });
  };
  
  useEffect(() => {
    const { isValid } = form.formState;
    if (fromAmount > 0 && fromToken && toToken && fromToken !== toToken && isValid) {
      const handler = setTimeout(async () => {
        setIsFetchingQuote(true);
        setQuote(null);
        try {
          const feeResult = await estimateNetworkFees({ inputToken: fromToken, outputToken: toToken, amount: fromAmount });
          const rate = EXCHANGE_RATES[fromToken]?.[toToken] ?? 0;
          const toAmount = fromAmount * rate;

          setQuote({
            fromToken,
            toToken,
            fromAmount,
            toAmount,
            rate,
            estimatedFee: feeResult.estimatedFee,
            optimalSwapTime: feeResult.optimalSwapTime,
            timestamp: Date.now(),
          });
        } catch (error) {
          console.error('Failed to fetch fee estimate:', error);
          toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch transaction details.' });
        } finally {
          setIsFetchingQuote(false);
        }
      }, 500);

      return () => clearTimeout(handler);
    } else if (quote) {
      setQuote(null);
    }
  }, [fromAmount, fromToken, toToken, form.formState.isValid]);


  const onSubmit = () => {
    if (!quote) return;
    if (Date.now() - quote.timestamp > QUOTE_EXPIRATION_MS) {
      toast({ variant: 'destructive', title: 'Quote Expired', description: 'Please get a new quote.' });
      setQuote(null);
      return;
    }
    if (balances[quote.fromToken] < quote.fromAmount) {
      form.setError('fromAmount', { type: 'manual', message: 'Insufficient balance.' });
      return;
    }
    onExecuteSwap(quote);
    form.reset({ fromAmount: 0, fromToken: quote.fromToken, toToken: quote.toToken });
    setQuote(null);
  };
  
  const fromBalance = balances[fromToken] ?? 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Exchange</CardTitle>
        <CardDescription>Swap tokens instantly</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <FormField
                control={form.control}
                name="fromToken"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>From</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <div className="flex items-center gap-2">
                            <TokenIcon symbol={field.value} className="h-5 w-5" />
                            <SelectValue placeholder="Select token" />
                          </div>
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {TOKENS.map(token => (
                          <SelectItem key={token.symbol} value={token.symbol}>
                             <div className="flex items-center gap-2">
                              <TokenIcon symbol={token.symbol} className="h-5 w-5" />
                              <span>{token.name} ({token.symbol})</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="fromAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <Input type="number" placeholder="0.0" {...field} className="pr-12 text-lg"/>
                        <span className="absolute inset-y-0 right-4 flex items-center text-sm text-muted-foreground">{fromToken}</span>
                      </div>
                    </FormControl>
                     <div className="flex justify-end text-xs text-muted-foreground">
                        Balance: {fromBalance.toLocaleString(undefined, { maximumFractionDigits: 8 })}
                      </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="relative flex justify-center">
              <Button type="button" variant="ghost" size="icon" className="z-10 bg-background" onClick={handleSwapTokens}>
                <ArrowRightLeft className="h-4 w-4" />
              </Button>
              <div className="absolute inset-y-1/2 w-full border-t"></div>
            </div>

            <div className="space-y-2">
              <FormField
                control={form.control}
                name="toToken"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>To</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <div className="flex items-center gap-2">
                            <TokenIcon symbol={field.value} className="h-5 w-5" />
                            <SelectValue placeholder="Select token" />
                          </div>
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {TOKENS.map(token => (
                          <SelectItem key={token.symbol} value={token.symbol}>
                            <div className="flex items-center gap-2">
                              <TokenIcon symbol={token.symbol} className="h-5 w-5" />
                              <span>{token.name} ({token.symbol})</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <div className="relative">
                  <Input readOnly value={isFetchingQuote ? "..." : quote?.toAmount.toFixed(8) || "0.0"} className="pr-12 text-lg bg-muted/50" />
                  <span className="absolute inset-y-0 right-4 flex items-center text-sm text-muted-foreground">{toToken}</span>
                </div>
            </div>
            
            {(isFetchingQuote || quote) && (
              <Card className="bg-background/50">
                <CardContent className="pt-6 text-sm space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rate</span>
                     {isFetchingQuote ? <Skeleton className="h-5 w-24" /> : <span>1 {fromToken} ≈ {quote?.rate.toFixed(4)} {toToken}</span>}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Est. Fee</span>
                    {isFetchingQuote ? <Skeleton className="h-5 w-20" /> : <span>${quote?.estimatedFee.toFixed(2)}</span>}
                  </div>
                  <div className="flex justify-between text-accent-foreground/80 bg-accent/20 p-2 rounded-md">
                    <span className="text-accent-foreground font-medium">Tip</span>
                    {isFetchingQuote ? <Skeleton className="h-5 w-32" /> : <span className="text-right">{quote?.optimalSwapTime}</span>}
                  </div>
                </CardContent>
              </Card>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={isFetchingQuote || !quote}>
              {isFetchingQuote && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isFetchingQuote ? 'Fetching Quote...' : (quote ? 'Confirm Swap' : 'Swap')}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
