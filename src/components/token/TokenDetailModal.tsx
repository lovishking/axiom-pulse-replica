"use client";

import React, { memo } from "react";
import { cn, formatRelativeTime } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeTokenModal } from "@/store/slices/uiSlice";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge, WarningBadge } from "@/components/ui/Badge";
import { BondingProgress } from "@/components/ui/Progress";
import { SimpleTooltip } from "@/components/ui/Tooltip";
import { TokenInfo, TokenAddress, TokenSocialLinks } from "./TokenInfo";
import {
  PriceDisplay,
  PercentageChange,
  CompactNumber,
  HoldersDisplay,
} from "./PriceDisplay";

/**
 * Token Detail Modal - Shows detailed token information
 */
export const TokenDetailModal = memo(function TokenDetailModal() {
  const dispatch = useAppDispatch();
  const { isOpen, token } = useAppSelector(
    (state) => state.ui.tokenDetailModal
  );

  const handleClose = () => {
    dispatch(closeTokenModal());
  };

  if (!token) return null;

  return (
    <Modal open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <ModalContent className="max-w-2xl">
        <ModalHeader>
          <div className="flex items-center gap-4 flex-1">
            <TokenInfo token={token} size="lg" showBadges={false} />
          </div>
        </ModalHeader>

        <ModalBody className="space-y-6">
          {/* Warning Badges */}
          {(token.isHoneypot || token.isMintable || token.isFreezable || (token.taxBuy ?? 0) > 5 || (token.taxSell ?? 0) > 5) && (
            <div className="flex flex-wrap gap-2 p-3 bg-accent-red/10 rounded-lg border border-accent-red/20">
              <span className="text-xs text-accent-red font-medium w-full mb-1">
                ⚠️ Security Warnings
              </span>
              {token.isHoneypot && <WarningBadge type="honeypot" />}
              {token.isMintable && <WarningBadge type="mintable" />}
              {token.isFreezable && <WarningBadge type="freezable" />}
              {((token.taxBuy ?? 0) > 5 || (token.taxSell ?? 0) > 5) && (
                <WarningBadge type="highTax" />
              )}
            </div>
          )}

          {/* Price & Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard label="Price" className="col-span-2 sm:col-span-1">
              <PriceDisplay value={token.price} size="lg" />
            </StatCard>
            
            <StatCard label="24h Change">
              <PercentageChange value={token.priceChange24h} size="lg" />
            </StatCard>
            
            <StatCard label="1h Change">
              <PercentageChange value={token.priceChange1h} size="md" />
            </StatCard>
            
            <StatCard label="5m Change">
              <PercentageChange value={token.priceChange5m} size="md" />
            </StatCard>
          </div>

          {/* Market Data */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <StatCard label="Market Cap">
              <CompactNumber value={token.marketCap} size="lg" />
            </StatCard>
            
            <StatCard label="Volume 24h">
              <CompactNumber value={token.volume24h} size="lg" />
            </StatCard>
            
            <StatCard label="Liquidity">
              <CompactNumber value={token.liquidity} size="lg" />
            </StatCard>
            
            <StatCard label="Holders">
              <HoldersDisplay value={token.holders} size="lg" />
            </StatCard>
            
            <StatCard label="Age">
              <span className="text-base font-medium text-text-primary">
                {formatRelativeTime(token.createdAt)}
              </span>
            </StatCard>
            
            <StatCard label="Status">
              <Badge
                variant={token.progress === 100 ? "success" : "warning"}
                size="md"
              >
                {token.progress === 100 ? "Migrated" : "Bonding"}
              </Badge>
            </StatCard>
          </div>

          {/* Bonding Progress */}
          {token.progress !== undefined && token.progress < 100 && (
            <div className="space-y-2">
              <label className="text-xs text-text-muted uppercase tracking-wider">
                Bonding Curve Progress
              </label>
              <BondingProgress progress={token.progress} size="md" />
            </div>
          )}

          {/* Contract Info */}
          <div className="p-4 bg-background-tertiary rounded-lg space-y-3">
            <h4 className="text-sm font-medium text-text-primary">
              Contract Information
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-text-muted">Token Address</label>
                <TokenAddress address={token.address} />
              </div>
              
              {token.devWallet && (
                <div className="space-y-1">
                  <label className="text-xs text-text-muted">Dev Wallet</label>
                  <div className="flex items-center gap-2">
                    <TokenAddress address={token.devWallet} />
                    {token.devHolding !== undefined && (
                      <Badge variant="outline" size="sm">
                        {token.devHolding.toFixed(1)}%
                      </Badge>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Taxes */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
              <div className="space-y-1">
                <label className="text-xs text-text-muted">Buy Tax</label>
                <span
                  className={cn(
                    "text-sm font-medium",
                    (token.taxBuy ?? 0) > 5 ? "text-accent-red" : "text-text-primary"
                  )}
                >
                  {token.taxBuy?.toFixed(1) ?? 0}%
                </span>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-text-muted">Sell Tax</label>
                <span
                  className={cn(
                    "text-sm font-medium",
                    (token.taxSell ?? 0) > 5 ? "text-accent-red" : "text-text-primary"
                  )}
                >
                  {token.taxSell?.toFixed(1) ?? 0}%
                </span>
              </div>
            </div>
          </div>

          {/* Top Holders */}
          {token.topHolders && token.topHolders.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-text-primary">
                Top Holders
              </h4>
              <div className="space-y-2">
                {token.topHolders.slice(0, 5).map((holder, index) => (
                  <div
                    key={holder.address}
                    className="flex items-center justify-between py-2 px-3 bg-background-tertiary rounded-lg"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-text-muted w-5">
                        #{index + 1}
                      </span>
                      <TokenAddress address={holder.address} />
                      {holder.label && (
                        <Badge variant="outline" size="sm">
                          {holder.label}
                        </Badge>
                      )}
                      {holder.isContract && (
                        <SimpleTooltip content="Contract address">
                          <span className="text-xs text-text-muted">📄</span>
                        </SimpleTooltip>
                      )}
                    </div>
                    <span className="text-sm font-mono text-text-primary">
                      {holder.percentage.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Social Links */}
          {token.socials && Object.keys(token.socials).length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-text-primary">
                Social Links
              </h4>
              <TokenSocialLinks socials={token.socials} size="md" />
            </div>
          )}
        </ModalBody>

        <ModalFooter>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              // Handle trade action
              window.open(`https://jup.ag/swap/SOL-${token.address}`, "_blank");
            }}
          >
            Trade on Jupiter
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
});

/**
 * Stat Card component for modal stats
 */
interface StatCardProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

function StatCard({ label, children, className }: StatCardProps) {
  return (
    <div className={cn("space-y-1", className)}>
      <label className="text-xs text-text-muted uppercase tracking-wider">
        {label}
      </label>
      <div>{children}</div>
    </div>
  );
}
