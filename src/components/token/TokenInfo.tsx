"use client";

import React, { memo, useMemo } from "react";
import Image from "next/image";
import { cn, truncateAddress, formatRelativeTime } from "@/lib/utils";
import { SimpleTooltip } from "@/components/ui/Tooltip";
import { Badge, VerificationBadge, WarningBadge } from "@/components/ui/Badge";
import type { Token } from "@/types";

/**
 * Token Info component - displays token name, symbol, and basic info
 * Memoized for performance optimization
 */
interface TokenInfoProps {
  token: Token;
  size?: "sm" | "md" | "lg";
  showBadges?: boolean;
  showAge?: boolean;
  className?: string;
}

export const TokenInfo = memo(function TokenInfo({
  token,
  size = "md",
  showBadges = true,
  showAge = false,
  className,
}: TokenInfoProps) {
  const sizeStyles = {
    sm: {
      container: "gap-2",
      image: 24,
      name: "text-xs",
      symbol: "text-2xs",
    },
    md: {
      container: "gap-3",
      image: 32,
      name: "text-sm",
      symbol: "text-xs",
    },
    lg: {
      container: "gap-4",
      image: 40,
      name: "text-base",
      symbol: "text-sm",
    },
  };

  const styles = sizeStyles[size];

  // Memoize warning badges
  const warningBadges = useMemo(() => {
    const badges: React.ReactNode[] = [];
    if (token.isHoneypot) {
      badges.push(<WarningBadge key="honeypot" type="honeypot" />);
    }
    if (token.isMintable) {
      badges.push(<WarningBadge key="mintable" type="mintable" />);
    }
    if (token.isFreezable) {
      badges.push(<WarningBadge key="freezable" type="freezable" />);
    }
    if ((token.taxBuy ?? 0) > 5 || (token.taxSell ?? 0) > 5) {
      badges.push(<WarningBadge key="tax" type="highTax" />);
    }
    return badges;
  }, [token.isHoneypot, token.isMintable, token.isFreezable, token.taxBuy, token.taxSell]);

  return (
    <div className={cn("flex items-center", styles.container, className)}>
      {/* Token Logo */}
      <div className="relative flex-shrink-0">
        <Image
          src={token.logo}
          alt={token.name}
          width={styles.image}
          height={styles.image}
          className="rounded-full bg-background-tertiary"
          loading="lazy"
        />
        {token.isVerified && (
          <VerificationBadge
            isVerified
            className="absolute -bottom-0.5 -right-0.5"
          />
        )}
      </div>

      {/* Token Details */}
      <div className="flex flex-col min-w-0">
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "font-medium text-text-primary truncate",
              styles.name
            )}
          >
            {token.name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <SimpleTooltip content={`Contract: ${token.address}`}>
            <span
              className={cn(
                "text-text-muted cursor-help",
                styles.symbol
              )}
            >
              {token.symbol}
            </span>
          </SimpleTooltip>

          {showAge && (
            <span className={cn("text-text-muted", styles.symbol)}>
              • {formatRelativeTime(token.createdAt)}
            </span>
          )}
        </div>

        {/* Warning Badges */}
        {showBadges && warningBadges.length > 0 && (
          <div className="flex items-center gap-1 mt-1">
            {warningBadges}
          </div>
        )}
      </div>
    </div>
  );
});

/**
 * Token Address component - displays truncated address with copy functionality
 */
interface TokenAddressProps {
  address: string;
  className?: string;
}

export const TokenAddress = memo(function TokenAddress({
  address,
  className,
}: TokenAddressProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Handle error silently
    }
  };

  return (
    <SimpleTooltip content={copied ? "Copied!" : "Click to copy"}>
      <button
        onClick={handleCopy}
        className={cn(
          "font-mono text-xs text-text-muted",
          "hover:text-text-primary transition-colors",
          "cursor-pointer",
          className
        )}
      >
        {truncateAddress(address)}
      </button>
    </SimpleTooltip>
  );
});

/**
 * Token Category Badge
 */
interface TokenCategoryBadgeProps {
  category: Token["category"];
  className?: string;
}

export const TokenCategoryBadge = memo(function TokenCategoryBadge({
  category,
  className,
}: TokenCategoryBadgeProps) {
  const config = {
    "new-pairs": { label: "New", variant: "info" as const, icon: "🆕" },
    "final-stretch": { label: "Final", variant: "warning" as const, icon: "🏁" },
    "migrated": { label: "Live", variant: "success" as const, icon: "✅" },
  };

  const { label, variant, icon } = config[category];

  return (
    <Badge variant={variant} size="sm" className={className}>
      <span>{icon}</span>
      {label}
    </Badge>
  );
});

/**
 * Token Social Links
 */
interface TokenSocialLinksProps {
  socials: Token["socials"];
  size?: "sm" | "md";
  className?: string;
}

export const TokenSocialLinks = memo(function TokenSocialLinks({
  socials,
  size = "sm",
  className,
}: TokenSocialLinksProps) {
  if (!socials) return null;

  const iconSize = size === "sm" ? "w-4 h-4" : "w-5 h-5";
  const buttonSize = size === "sm" ? "p-1" : "p-1.5";

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {socials.website && (
        <SimpleTooltip content="Website">
          <a
            href={socials.website}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonSize,
              "rounded text-text-muted hover:text-text-primary hover:bg-background-hover transition-colors"
            )}
          >
            <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
          </a>
        </SimpleTooltip>
      )}
      {socials.twitter && (
        <SimpleTooltip content="Twitter">
          <a
            href={socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonSize,
              "rounded text-text-muted hover:text-text-primary hover:bg-background-hover transition-colors"
            )}
          >
            <svg className={iconSize} fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </SimpleTooltip>
      )}
      {socials.telegram && (
        <SimpleTooltip content="Telegram">
          <a
            href={socials.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonSize,
              "rounded text-text-muted hover:text-text-primary hover:bg-background-hover transition-colors"
            )}
          >
            <svg className={iconSize} fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
          </a>
        </SimpleTooltip>
      )}
      {socials.discord && (
        <SimpleTooltip content="Discord">
          <a
            href={socials.discord}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonSize,
              "rounded text-text-muted hover:text-text-primary hover:bg-background-hover transition-colors"
            )}
          >
            <svg className={iconSize} fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
            </svg>
          </a>
        </SimpleTooltip>
      )}
    </div>
  );
});
