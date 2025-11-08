import { Bitcoin, HelpCircle } from 'lucide-react';
import type { SVGProps } from 'react';

const AgtIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 100" {...props}>
    <circle cx="50" cy="50" r="45" fill="currentColor" opacity="0.2" />
    <text x="50" y="58" textAnchor="middle" fontSize="40" fill="currentColor" fontWeight="bold">A</text>
  </svg>
);

const S96tIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 100" {...props}>
    <circle cx="50" cy="50" r="45" fill="currentColor" opacity="0.2" />
    <text x="50" y="62" textAnchor="middle" fontSize="35" fill="currentColor" fontWeight="bold">S96</text>
  </svg>
);

const BtcYtIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 100" {...props}>
    <circle cx="50" cy="50" r="45" fill="currentColor" opacity="0.2" />
    <text x="50" y="62" textAnchor="middle" fontSize="30" fill="currentColor" fontWeight="bold">BYT</text>
  </svg>
);

const GtpsIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 100" {...props}>
    <circle cx="50" cy="50" r="45" fill="currentColor" opacity="0.2" />
    <text x="50" y="62" textAnchor="middle" fontSize="30" fill="currentColor" fontWeight="bold">GTP</text>
  </svg>
);

const AgoldIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 100" {...props}>
    <circle cx="50" cy="50" r="45" fill="currentColor" opacity="0.2" />
    <text x="50" y="62" textAnchor="middle" fontSize="30" fill="currentColor" fontWeight="bold">AG</text>
  </svg>
);

const TOKEN_ICON_MAP: Record<string, React.FC<SVGProps<SVGSVGElement>>> = {
  AGT: AgtIcon,
  S96t: S96tIcon,
  BTCYT: BtcYtIcon,
  BTC: Bitcoin,
  GTPS: GtpsIcon,
  AGOLD: AgoldIcon,
};

interface TokenIconProps extends SVGProps<SVGSVGElement> {
  symbol?: string;
}

export function TokenIcon({ symbol, ...props }: TokenIconProps) {
  const IconComponent = symbol ? TOKEN_ICON_MAP[symbol] : HelpCircle;
  return IconComponent ? <IconComponent {...props} /> : <HelpCircle {...props} />;
}
