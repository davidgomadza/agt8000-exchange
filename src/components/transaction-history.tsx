import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Transaction } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { TokenIcon } from './token-icon';

interface TransactionHistoryProps {
  transactions: Transaction[];
}

export function TransactionHistory({ transactions }: TransactionHistoryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction History</CardTitle>
        <CardDescription>A record of your past token swaps.</CardDescription>
      </CardHeader>
      <CardContent>
        {transactions.length === 0 ? (
          <div className="flex h-48 items-center justify-center rounded-md border-2 border-dashed">
            <p className="text-muted-foreground">No transactions yet.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead className="text-right">Fee (USD)</TableHead>
                <TableHead className="text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map(tx => (
                <TableRow key={tx.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       <TokenIcon symbol={tx.fromToken} className="h-5 w-5 text-red-500" />
                      <span className="font-medium">
                        -{tx.fromAmount.toLocaleString()} {tx.fromToken}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <TokenIcon symbol={tx.toToken} className="h-5 w-5 text-green-500" />
                       <span className="font-medium">
                        +{tx.toAmount.toLocaleString(undefined, { maximumFractionDigits: 8 })} {tx.toToken}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">${tx.fee.toFixed(2)}</TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {formatDistanceToNow(tx.date, { addSuffix: true })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
