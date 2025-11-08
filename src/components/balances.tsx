import type { Balance } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TokenIcon } from '@/components/token-icon';

interface BalancesProps {
  balances: Balance;
}

export function Balances({ balances }: BalancesProps) {
  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold tracking-tight">Your Wallet</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {Object.entries(balances).map(([symbol, amount]) => (
          <Card key={symbol} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{symbol}</CardTitle>
              <TokenIcon symbol={symbol} className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {amount.toLocaleString(undefined, {
                  maximumFractionDigits: symbol === 'BTC' ? 8 : 2,
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
