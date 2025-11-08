'use client';

import { useState } from 'react';
import { Balances } from '@/components/balances';
import { Header } from '@/components/header';
import { SwapForm } from '@/components/swap-form';
import { TransactionHistory } from '@/components/transaction-history';
import { INITIAL_BALANCES } from '@/lib/constants';
import type { Balance, SwapExecution, Transaction } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [balances, setBalances] = useState<Balance>(INITIAL_BALANCES);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const { toast } = useToast();

  const handleExecuteSwap = (swap: SwapExecution) => {
    const { fromToken, fromAmount, toToken, toAmount, estimatedFee } = swap;

    if (balances[fromToken] < fromAmount) {
      toast({
        variant: 'destructive',
        title: 'Transaction Failed',
        description: 'Insufficient funds.',
      });
      return;
    }

    const newTransaction: Transaction = {
      id: new Date().getTime().toString(),
      fromToken,
      fromAmount,
      toToken,
      toAmount,
      date: new Date(),
      fee: estimatedFee,
    };

    setTransactions(prev => [newTransaction, ...prev]);

    setBalances(prev => {
      const newBalances = { ...prev };
      newBalances[fromToken] -= fromAmount;
      newBalances[toToken] = (newBalances[toToken] || 0) + toAmount;
      return newBalances;
    });

    toast({
      title: 'Swap Successful',
      description: `Exchanged ${fromAmount.toFixed(2)} ${fromToken} for ${toAmount.toFixed(4)} ${toToken}.`,
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-8 p-4 md:p-8 lg:p-10">
        <Balances balances={balances} />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <SwapForm balances={balances} onExecuteSwap={handleExecuteSwap} />
          </div>
          <div className="lg:col-span-2">
            <TransactionHistory transactions={transactions} />
          </div>
        </div>
      </main>
    </div>
  );
}
