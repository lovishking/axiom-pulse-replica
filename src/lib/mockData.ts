import type { Token, TokenCategory, TokenHolder, TokenSocials } from "@/types";
import { generateId, randomBetween, randomPriceChange } from "./utils";

/**
 * Mock token data generator for development and testing
 */

// Token name prefixes and suffixes for realistic names
const TOKEN_PREFIXES = [
  "Doge", "Shiba", "Pepe", "Wojak", "Moon", "Rocket", "Diamond", "Ape",
  "Based", "Giga", "Chad", "Sigma", "Alpha", "Beta", "Mega", "Ultra",
  "Super", "Turbo", "Hyper", "Quantum", "Cosmic", "Solar", "Lunar", "Star",
  "Galaxy", "Nebula", "Phantom", "Shadow", "Ghost", "Spirit", "Soul", "Dark",
  "Light", "Golden", "Silver", "Crystal", "Magic", "Mystic", "Cyber", "Neon",
];

const TOKEN_SUFFIXES = [
  "Inu", "Coin", "Token", "Finance", "Swap", "Dex", "Protocol", "Network",
  "Chain", "Labs", "DAO", "AI", "Bot", "Cash", "Pay", "X", "2.0", "Pro",
  "Plus", "Max", "Prime", "Elite", "Genesis", "Classic", "Gold", "Platinum",
  "", "", "", "", // Empty for variety
];

/**
 * Generate a random token name and symbol
 */
function generateTokenName(): { name: string; symbol: string } {
  const prefix = TOKEN_PREFIXES[Math.floor(Math.random() * TOKEN_PREFIXES.length)];
  const suffix = TOKEN_SUFFIXES[Math.floor(Math.random() * TOKEN_SUFFIXES.length)];
  const name = `${prefix}${suffix}`;
  
  // Generate symbol (2-5 uppercase letters)
  const symbolLength = Math.floor(Math.random() * 4) + 2;
  const symbol = name.replace(/[aeiou]/gi, "").substring(0, symbolLength).toUpperCase() || 
    name.substring(0, symbolLength).toUpperCase();
  
  return { name, symbol };
}

/**
 * Generate a random Solana-like address
 */
function generateAddress(): string {
  const chars = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let address = "";
  for (let i = 0; i < 44; i++) {
    address += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return address;
}

/**
 * Generate random token holders
 */
function generateHolders(): TokenHolder[] {
  const count = Math.floor(Math.random() * 5) + 3;
  const holders: TokenHolder[] = [];
  let remainingPercentage = 100;
  
  for (let i = 0; i < count; i++) {
    const isLast = i === count - 1;
    const maxPercentage = isLast ? remainingPercentage : remainingPercentage * 0.5;
    const percentage = isLast
      ? remainingPercentage
      : randomBetween(1, Math.min(maxPercentage, 30));
    
    remainingPercentage -= percentage;
    
    holders.push({
      address: generateAddress(),
      percentage: Math.round(percentage * 100) / 100,
      isContract: Math.random() > 0.7,
      label: Math.random() > 0.8 ? ["Dev", "Team", "Marketing", "LP"][Math.floor(Math.random() * 4)] : undefined,
    });
  }
  
  return holders.sort((a, b) => b.percentage - a.percentage);
}

/**
 * Generate random social links
 */
function generateSocials(): TokenSocials {
  const socials: TokenSocials = {};
  
  if (Math.random() > 0.3) {
    socials.twitter = `https://twitter.com/token${Math.floor(Math.random() * 10000)}`;
  }
  if (Math.random() > 0.4) {
    socials.telegram = `https://t.me/token${Math.floor(Math.random() * 10000)}`;
  }
  if (Math.random() > 0.6) {
    socials.website = `https://token${Math.floor(Math.random() * 10000)}.com`;
  }
  if (Math.random() > 0.8) {
    socials.discord = `https://discord.gg/token${Math.floor(Math.random() * 10000)}`;
  }
  
  return socials;
}

/**
 * Generate a single mock token
 */
export function generateMockToken(category: TokenCategory, index: number): Token {
  const { name, symbol } = generateTokenName();
  const price = category === "migrated" 
    ? randomBetween(0.00001, 1)
    : randomBetween(0.0000001, 0.01);
  
  const baseMarketCap = category === "migrated"
    ? randomBetween(50000, 10000000)
    : category === "final-stretch"
    ? randomBetween(20000, 100000)
    : randomBetween(1000, 50000);
  
  const progress = category === "final-stretch"
    ? randomBetween(70, 99)
    : category === "new-pairs"
    ? randomBetween(0, 50)
    : 100;
  
  // Age in milliseconds
  const maxAge = category === "new-pairs"
    ? 60 * 60 * 1000 // 1 hour max for new pairs
    : category === "final-stretch"
    ? 24 * 60 * 60 * 1000 // 1 day max for final stretch
    : 7 * 24 * 60 * 60 * 1000; // 1 week max for migrated
  
  const createdAt = Date.now() - Math.floor(Math.random() * maxAge);
  
  return {
    id: generateId(),
    address: generateAddress(),
    name,
    symbol,
    logo: `https://api.dicebear.com/7.x/shapes/svg?seed=${name}${index}`,
    price,
    priceChange24h: randomPriceChange(50),
    priceChange1h: randomPriceChange(20),
    priceChange5m: randomPriceChange(10),
    marketCap: baseMarketCap,
    volume24h: baseMarketCap * randomBetween(0.1, 2),
    liquidity: baseMarketCap * randomBetween(0.05, 0.3),
    holders: Math.floor(randomBetween(10, category === "migrated" ? 5000 : 500)),
    createdAt,
    category,
    progress,
    devWallet: generateAddress(),
    devHolding: randomBetween(0, 15),
    topHolders: generateHolders(),
    socials: generateSocials(),
    isVerified: Math.random() > 0.7,
    isHoneypot: Math.random() > 0.95,
    isMintable: Math.random() > 0.8,
    isFreezable: Math.random() > 0.9,
    taxBuy: Math.random() > 0.7 ? randomBetween(0, 10) : 0,
    taxSell: Math.random() > 0.7 ? randomBetween(0, 10) : 0,
  };
}

/**
 * Generate multiple mock tokens for a category
 */
export function generateMockTokens(category: TokenCategory, count = 50): Token[] {
  return Array.from({ length: count }, (_, i) => generateMockToken(category, i));
}

/**
 * Generate mock tokens for all categories
 */
export function generateAllMockTokens(countPerCategory = 50): Record<TokenCategory, Token[]> {
  return {
    "new-pairs": generateMockTokens("new-pairs", countPerCategory),
    "final-stretch": generateMockTokens("final-stretch", countPerCategory),
    "migrated": generateMockTokens("migrated", countPerCategory),
  };
}

/**
 * Simulate a price update for a token
 */
export function simulatePriceUpdate(token: Token): Partial<Token> {
  const priceChange = 1 + (randomPriceChange(2) / 100);
  const newPrice = token.price * priceChange;
  const volumeChange = 1 + (randomPriceChange(5) / 100);
  
  return {
    price: newPrice,
    priceChange5m: randomPriceChange(10),
    priceChange1h: token.priceChange1h + randomPriceChange(1),
    priceChange24h: token.priceChange24h + randomPriceChange(0.5),
    volume24h: token.volume24h * volumeChange,
    marketCap: (token.marketCap / token.price) * newPrice,
  };
}
