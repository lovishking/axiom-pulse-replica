"use client";

import React, { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SimpleTooltip } from "@/components/ui/Tooltip";
import { setActiveMainTab } from "@/store/slices/uiSlice";
import type { MainTab } from "@/types";

/**
 * Header component - Main navigation header
 */
export const Header = memo(function Header() {
  const dispatch = useAppDispatch();
  const isConnected = useAppSelector((state) => state.ui.wsConnected);
  const activeMainTab = useAppSelector((state) => state.ui.activeMainTab);

  const handleTabChange = (tab: MainTab) => {
    dispatch(setActiveMainTab(tab));
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50",
        "h-16 px-4 lg:px-6",
        "bg-background-secondary/80 backdrop-blur-xl",
        "border-b border-border"
      )}
    >
      <div className="h-full max-w-[1920px] mx-auto flex items-center justify-between">
        {/* Logo & Navigation */}
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 bg-gradient-to-br from-pulse-primary to-pulse-secondary rounded-lg" />
              <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
            </div>
            <span className="text-xl font-bold text-text-primary hidden sm:block">
              Axiom
            </span>
          </Link>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1">
            <NavTab 
              active={activeMainTab === "discover"} 
              onClick={() => handleTabChange("discover")}
            >
              Discover
            </NavTab>
            <NavTab 
              active={activeMainTab === "trackers"} 
              onClick={() => handleTabChange("trackers")}
            >
              Trackers
            </NavTab>
            <NavTab 
              active={activeMainTab === "perpetuals"} 
              onClick={() => handleTabChange("perpetuals")}
            >
              Perpetuals
            </NavTab>
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Connection Status */}
          <SimpleTooltip
            content={isConnected ? "Real-time updates active" : "Connecting..."}
          >
            <div>
              <StatusBadge
                status={isConnected ? "online" : "syncing"}
                label={isConnected ? "Live" : "Connecting"}
              />
            </div>
          </SimpleTooltip>

          {/* Network Selector */}
          <button
            className={cn(
              "hidden sm:flex items-center gap-2",
              "px-3 py-2 rounded-lg",
              "bg-background-tertiary border border-border-light",
              "text-sm text-text-primary",
              "hover:bg-background-hover transition-colors"
            )}
          >
            <Image
              src="https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png"
              alt="Solana"
              width={20}
              height={20}
              className="rounded-full"
            />
            <span>SOL</span>
            <svg
              className="w-4 h-4 text-text-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {/* Connect Wallet Button */}
          <Button variant="primary" size="sm" className="hidden sm:inline-flex">
            Connect Wallet
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-background-hover transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
});

/**
 * Navigation Tab component
 */
interface NavTabProps {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function NavTab({ active = false, onClick, children }: NavTabProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-lg",
        "text-sm font-medium",
        "transition-colors duration-200",
        active
          ? "text-text-primary bg-background-hover"
          : "text-text-secondary hover:text-text-primary hover:bg-background-hover"
      )}
    >
      {children}
    </button>
  );
}

export default Header;
