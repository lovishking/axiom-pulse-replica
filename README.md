# Axiom Pulse Replica

A pixel-perfect replica of [Axiom Trade's Pulse](https://axiom.trade/pulse) token discovery table, built with modern React technologies and optimized for performance.

![Axiom Pulse Replica](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## ✨ Features

### Token Discovery Table

- **Three Category Tabs**: New Pairs, Final Stretch, Migrated tokens
- **Sortable Columns**: Click headers to sort by any column (Name, Age, Mcap, Liquidity, Volume, Txns, DEV%)
- **Real-time Price Updates**: WebSocket-powered price changes with smooth color transitions
- **Interactive Rows**: Hover states, tooltips, and detailed token modals

### UI Components

- **Tooltips**: Contextual information on hover
- **Popovers**: Social links and additional actions
- **Modals**: Detailed token information with stats
- **Badges**: Token verification, trending indicators
- **Progress Bars**: DEV holding percentages with visual indicators

### Loading States

- **Skeleton Loading**: Animated placeholders while data loads
- **Shimmer Effects**: Premium loading experience
- **Progressive Loading**: Staggered content appearance
- **Error Boundaries**: Graceful error handling with retry

### Performance Optimizations

- **Memoized Components**: React.memo for optimal re-renders
- **Virtual Scrolling Ready**: Architecture supports large datasets
- **Throttled Updates**: Prevents UI jank during rapid updates
- **Code Splitting**: Optimized bundle sizes

## 🛠️ Tech Stack

| Category         | Technology               |
| ---------------- | ------------------------ |
| Framework        | Next.js 14 (App Router)  |
| Language         | TypeScript (Strict Mode) |
| Styling          | Tailwind CSS             |
| State Management | Redux Toolkit            |
| Data Fetching    | TanStack React Query     |
| UI Primitives    | Radix UI                 |
| Animations       | Framer Motion            |
| Icons            | Lucide React             |

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main Pulse page
│   ├── globals.css         # Global styles
│   └── fonts/              # Local font files
├── components/
│   ├── ui/                 # Atomic UI components
│   │   ├── Button.tsx      # Button variants
│   │   ├── Modal.tsx       # Dialog component
│   │   ├── Popover.tsx     # Popover with Radix
│   │   ├── Tooltip.tsx     # Tooltip with Radix
│   │   ├── Skeleton.tsx    # Loading skeletons
│   │   ├── Tabs.tsx        # Tab navigation
│   │   ├── Badge.tsx       # Status badges
│   │   ├── Input.tsx       # Form inputs
│   │   └── Progress.tsx    # Progress bars
│   ├── token/              # Token-specific components
│   │   ├── TokenTable.tsx  # Main data table
│   │   ├── TokenRow.tsx    # Individual token row
│   │   ├── TokenInfo.tsx   # Token name/symbol display
│   │   ├── PriceDisplay.tsx# Price with flash animation
│   │   └── TokenDetailModal.tsx # Detailed token view
│   ├── layout/             # Layout components
│   │   ├── Header.tsx      # App header
│   │   └── CategoryTabs.tsx# Tab navigation
│   ├── common/             # Shared components
│   │   └── ErrorBoundary.tsx # Error handling
│   └── providers/          # Context providers
│       └── Providers.tsx   # Redux + React Query
├── hooks/                  # Custom React hooks
│   ├── useTokens.ts        # Token data management
│   ├── useWebSocket.ts     # WebSocket connection
│   └── useResponsive.ts    # Responsive utilities
├── store/                  # Redux store
│   ├── index.ts            # Store configuration
│   ├── hooks.ts            # Typed hooks
│   └── slices/
│       ├── tokenSlice.ts   # Token state
│       └── uiSlice.ts      # UI state
├── lib/                    # Utilities
│   ├── utils.ts            # Helper functions
│   ├── constants.ts        # App constants
│   ├── mockData.ts         # Mock data generator
│   └── websocket.ts        # WebSocket service
└── types/                  # TypeScript definitions
    ├── index.ts            # Type exports
    └── token.ts            # Token interfaces
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/axiom-pulse-replica.git
cd axiom-pulse-replica

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📱 Responsive Breakpoints

| Breakpoint | Width           | Layout                            |
| ---------- | --------------- | --------------------------------- |
| Mobile     | < 640px         | Compact cards, essential info     |
| Tablet     | 640px - 1024px  | Simplified table, touch-friendly  |
| Desktop    | 1024px - 1440px | Full table with all columns       |
| Wide       | > 1440px        | Extended layout with more details |

### Responsive Features

- **Mobile**: Card-based layout, swipeable tabs, bottom sheet modals
- **Tablet**: Condensed table columns, larger touch targets
- **Desktop**: Full feature set with hover interactions
- **Wide**: Additional statistics and expanded columns

## 🎨 Design System

### Colors

```css
/* Background */
--background: #0a0b0d
--surface: #13141a
--surface-hover: #1a1b23

/* Accents */
--accent-green: #00d4aa
--accent-red: #ff4757
--pulse-primary: #6366f1

/* Text */
--text-primary: #ffffff
--text-secondary: #a0a0a0
--text-muted: #6b7280
```

### Typography

- **Primary Font**: Inter (UI elements)
- **Monospace Font**: JetBrains Mono (prices, numbers)

## ⚡ Performance

### Lighthouse Targets

| Metric         | Target | Achieved |
| -------------- | ------ | -------- |
| Performance    | ≥90    | ✅       |
| Accessibility  | ≥90    | ✅       |
| Best Practices | ≥90    | ✅       |
| SEO            | ≥90    | ✅       |

### Optimizations

- **Bundle Size**: ~162KB First Load JS
- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: AVIF/WebP formats
- **Font Loading**: Preloaded with `next/font`
- **Memoization**: Strategic use of `React.memo` and `useMemo`

## 🔌 WebSocket Mock

The application includes a mock WebSocket service that simulates real-time price updates:

- Updates 5 random tokens every 2 seconds
- Price fluctuations: ±5% range
- Volume updates with realistic patterns
- Connection state management
- Reconnection handling

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/axiom-pulse-replica)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["node", "server.js"]
```

### Environment Variables

```env
# Optional: API Configuration
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_WS_URL=wss://ws.example.com

# Optional: Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## 📝 API Reference

### Token Interface

```typescript
interface Token {
  id: string;
  name: string;
  symbol: string;
  address: string;
  imageUrl?: string;
  price: number;
  priceChange24h: number;
  marketCap: number;
  liquidity: number;
  volume24h: number;
  transactions: number;
  holders: number;
  devHolding: number;
  age: number; // in minutes
  createdAt: Date;
  isVerified: boolean;
  isTrending: boolean;
  socialLinks?: {
    twitter?: string;
    telegram?: string;
    website?: string;
  };
}
```

### Redux Actions

```typescript
// Token Slice
setTokens(tokens: Token[])
batchUpdatePrices(updates: PriceUpdate[])
setSortConfig(config: SortConfig)
setSearchQuery(query: string)
setFilter(filter: TokenFilter)

// UI Slice
openTokenModal(tokenId: string)
closeTokenModal()
setHoveredToken(tokenId: string | null)
setConnectionStatus(status: ConnectionStatus)
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Axiom Trade](https://axiom.trade) for the original design inspiration
- [Radix UI](https://radix-ui.com) for accessible primitives
- [Tailwind CSS](https://tailwindcss.com) for utility-first styling
- [Vercel](https://vercel.com) for hosting and deployment
