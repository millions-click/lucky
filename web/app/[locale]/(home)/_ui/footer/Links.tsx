import {
  DexScreenerIcon,
  GithubIcon,
  IconSet,
  JupiterIcon,
  TelegramIcon,
  XIcon,
} from '@/ui/icons';

const { Icon } = IconSet({
  github: GithubIcon,
  x: XIcon,
  telegram: TelegramIcon,
  dex: DexScreenerIcon,
  jup: JupiterIcon,
});

const {
  NEXT_PUBLIC_REPO_NAME = '',
  NEXT_PUBLIC_X_USERNAME = '',
  NEXT_PUBLIC_TELEGRAM_USERNAME = '',
  NEXT_PUBLIC_DEX_ID = '',
  NEXT_PUBLIC_CA = '',
} = process.env;

const LINKS = [
  {
    name: 'github',
    href: `https://github.com/${NEXT_PUBLIC_REPO_NAME}`,
    label: 'Open GitHub repository',
  },
  {
    name: 'x',
    href: `https://x.com/${NEXT_PUBLIC_X_USERNAME}`,
    label: 'Open X (Twitter) profile',
  },
  {
    name: 'telegram',
    href: `https://t.me/${NEXT_PUBLIC_TELEGRAM_USERNAME}`,
    label: 'Open Telegram channel',
  },
  {
    name: 'dex',
    href: `https://dexscreener.com/solana/${NEXT_PUBLIC_DEX_ID}`,
    label: 'View token on DexScreener',
  },
  {
    name: 'jup',
    href: `https://jup.ag/swap?sell=${NEXT_PUBLIC_CA}&buy=So11111111111111111111111111111111111111112`,
    label: 'Sell token on Jupiter',
  },
];

export function Links() {
  return (
    <div className="flex flex-col-reverse p-2 text-white lg:flex-row lg:gap-4 bg-base-300/20 xs:p-4 rounded-box">
      {LINKS.map(({ name, href, label }) => (
        <a
          key={name}
          href={href}
          className="btn btn-circle btn-ghost"
          target="_blank"
          rel="noopener noreferrer"
          title={label}
          aria-label={label}
        >
          <Icon
            name={name}
            className="w-8 h-8 text-white pointer-events-none fill-white"
          />
        </a>
      ))}
    </div>
  );
}
