"use client";

import React, { useEffect, useState } from "react";

export const DEFAULT_LOGO_URL =
  "https://res.cloudinary.com/drmpv5vne/video/upload/v1798785964/coral_group_new_year_2027_inxhfb.mp4";

export const LOGO_STORAGE_KEY = "coral_site_logo_url";
export const LOGO_UPDATED_EVENT = "coral-site-logo-updated";

export function isVideoLogoUrl(url: string): boolean {
  if (!url) return false;
  const cleanUrl = url.split("?")[0].split("#")[0].toLowerCase();
  return (
    cleanUrl.endsWith(".mp4") ||
    cleanUrl.endsWith(".webm") ||
    cleanUrl.endsWith(".ogg") ||
    cleanUrl.endsWith(".mov") ||
    cleanUrl.includes("/video/upload/")
  );
}

interface SiteLogoProps {
  className?: string;
  alt?: string;
  overrideUrl?: string;
}

export default function SiteLogo({
  className = "w-full h-auto object-contain",
  alt = "Coral Group Logo",
  overrideUrl,
}: SiteLogoProps) {
  const [logoUrl, setLogoUrl] = useState<string>(overrideUrl || DEFAULT_LOGO_URL);

  useEffect(() => {
    if (overrideUrl !== undefined) {
      setLogoUrl(overrideUrl || DEFAULT_LOGO_URL);
      return;
    }

    const cached =
      typeof window !== "undefined" ? localStorage.getItem(LOGO_STORAGE_KEY) : null;
    if (cached) {
      setLogoUrl(cached);
    }

    let cancelled = false;

    const fetchLogo = async () => {
      try {
        const res = await fetch("/api/site-settings/logo/", { cache: "no-store" });
        const json = await res.json();
        if (!cancelled && json?.success && json?.data?.logoUrl) {
          setLogoUrl(json.data.logoUrl);
          localStorage.setItem(LOGO_STORAGE_KEY, json.data.logoUrl);
        }
      } catch {
        // Keep cached or default logo if request fails
      }
    };

    fetchLogo();

    const handleLogoUpdated = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setLogoUrl(customEvent.detail);
      }
    };

    window.addEventListener(LOGO_UPDATED_EVENT, handleLogoUpdated);
    return () => {
      cancelled = true;
      window.removeEventListener(LOGO_UPDATED_EVENT, handleLogoUpdated);
    };
  }, [overrideUrl]);

  const activeUrl = overrideUrl !== undefined ? overrideUrl : logoUrl;

  if (isVideoLogoUrl(activeUrl)) {
    return (
      <video
        key={activeUrl}
        src={activeUrl}
        autoPlay
        loop
        muted
        playsInline
        className={className}
      />
    );
  }

  return <img src={activeUrl} alt={alt} className={className} />;
}
