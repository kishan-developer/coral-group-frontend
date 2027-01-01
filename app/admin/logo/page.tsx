"use client";

import React, { useEffect, useState } from "react";
import {
  Image as ImageIcon,
  Video,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Link2,
  Eye,
  Sparkles,
} from "lucide-react";
import {
  DEFAULT_LOGO_URL,
  LOGO_STORAGE_KEY,
  LOGO_UPDATED_EVENT,
  isVideoLogoUrl,
} from "@/app/Components/Shared/SiteLogo";

const LOGO_PRESETS = [
  {
    label: "New Year 2027 Video Logo",
    url: "https://res.cloudinary.com/drmpv5vne/video/upload/v1798785964/coral_group_new_year_2027_inxhfb.mp4",
    type: "video",
  },
  {
    label: "Standard Coral Group Logo (PNG)",
    url: "https://res.cloudinary.com/drmpv5vne/image/upload/v1790250564/Coral_4-02_jhwyfz.png",
    type: "image",
  },
];

export default function AdminLogoSettingsPage() {
  const [logoUrl, setLogoUrl] = useState("");
  const [savedLogoUrl, setSavedLogoUrl] = useState("");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [previewError, setPreviewError] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    const fetchCurrentLogo = async () => {
      try {
        const res = await fetch("/api/site-settings/logo/", { cache: "no-store" });
        const json = await res.json();
        if (json?.success && json?.data?.logoUrl) {
          setLogoUrl(json.data.logoUrl);
          setSavedLogoUrl(json.data.logoUrl);
          setUpdatedAt(json.data.updatedAt || null);
        } else {
          setLogoUrl(DEFAULT_LOGO_URL);
          setSavedLogoUrl(DEFAULT_LOGO_URL);
        }
      } catch {
        setLogoUrl(DEFAULT_LOGO_URL);
        setSavedLogoUrl(DEFAULT_LOGO_URL);
      } finally {
        setLoading(false);
      }
    };

    fetchCurrentLogo();
  }, []);

  const broadcastLogoUpdate = (newUrl: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(LOGO_STORAGE_KEY, newUrl);
      window.dispatchEvent(new CustomEvent(LOGO_UPDATED_EVENT, { detail: newUrl }));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmed = logoUrl.trim();
    if (!trimmed) {
      setFeedback({ type: "error", message: "Please enter a logo URL." });
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/site-settings/logo/", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ logoUrl: trimmed }),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to update logo");
      }

      setLogoUrl(json.data.logoUrl);
      setSavedLogoUrl(json.data.logoUrl);
      setUpdatedAt(json.data.updatedAt);
      broadcastLogoUpdate(json.data.logoUrl);
      setFeedback({
        type: "success",
        message: "Website logo updated successfully! Changes are now live in the header and footer.",
      });
    } catch (err: any) {
      setFeedback({
        type: "error",
        message: err?.message || "Something went wrong while updating the logo.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setFeedback(null);
    setResetting(true);
    try {
      const res = await fetch("/api/site-settings/logo/", {
        method: "DELETE",
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to reset logo");
      }

      setLogoUrl(json.data.logoUrl);
      setSavedLogoUrl(json.data.logoUrl);
      setUpdatedAt(json.data.updatedAt);
      setPreviewError(false);
      broadcastLogoUpdate(json.data.logoUrl);
      setFeedback({
        type: "success",
        message: "Logo reset to default.",
      });
    } catch (err: any) {
      setFeedback({
        type: "error",
        message: err?.message || "Failed to reset logo.",
      });
    } finally {
      setResetting(false);
    }
  };

  const trimmedUrl = logoUrl.trim();
  const isVideo = isVideoLogoUrl(trimmedUrl);
  const hasUnsavedChanges = trimmedUrl !== savedLogoUrl;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#94cb3d]" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <ImageIcon className="w-6 h-6 text-[#94cb3d]" />
            Site Logo Settings
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Update the website header and footer logo by pasting an image or video URL (e.g. Cloudinary PNG, SVG, WebP, or MP4).
          </p>
        </div>
        {updatedAt && (
          <div className="text-xs text-gray-500 bg-[#1a1a1a] border border-white/10 px-3 py-2 rounded-lg">
            Last updated: {new Date(updatedAt).toLocaleString()}
          </div>
        )}
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`flex items-center gap-3 p-4 rounded-xl border text-sm ${
            feedback.type === "success"
              ? "bg-[#94cb3d]/10 border-[#94cb3d]/30 text-[#94cb3d]"
              : "bg-red-500/10 border-red-500/30 text-red-400"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Card */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 bg-[#1a1a1a] border border-white/10 rounded-xl p-6 space-y-6"
        >
          <div>
            <label
              htmlFor="logoUrl"
              className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2"
            >
              <Link2 className="w-4 h-4 text-[#94cb3d]" />
              Logo URL
            </label>
            <input
              id="logoUrl"
              type="text"
              value={logoUrl}
              onChange={(e) => {
                setLogoUrl(e.target.value);
                setPreviewError(false);
                setFeedback(null);
              }}
              placeholder="https://res.cloudinary.com/.../logo.png or .mp4"
              className="w-full px-4 py-3 bg-[#0f0f0f] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#94cb3d] transition-colors text-sm"
            />
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-gray-500">
                Supports image URLs (.png, .jpg, .svg, .webp) and video URLs (.mp4, .webm).
              </p>
              {trimmedUrl && (
                <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10">
                  {isVideo ? (
                    <>
                      <Video className="w-3 h-3 text-[#94cb3d]" /> Video
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-3 h-3 text-[#94cb3d]" /> Image
                    </>
                  )}
                </span>
              )}
            </div>
          </div>

          {/* Quick Presets */}
          <div className="pt-2 border-t border-white/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#94cb3d]" />
              Quick Presets
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LOGO_PRESETS.map((preset) => {
                const isSelected = trimmedUrl === preset.url;
                return (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() => {
                      setLogoUrl(preset.url);
                      setPreviewError(false);
                      setFeedback(null);
                    }}
                    className={`text-left p-3 rounded-lg border transition-all text-xs ${
                      isSelected
                        ? "bg-[#94cb3d]/10 border-[#94cb3d] text-white"
                        : "bg-[#0f0f0f] border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    <div className="font-semibold flex items-center gap-1.5 mb-1">
                      {preset.type === "video" ? (
                        <Video className="w-3.5 h-3.5 text-[#94cb3d]" />
                      ) : (
                        <ImageIcon className="w-3.5 h-3.5 text-[#94cb3d]" />
                      )}
                      {preset.label}
                    </div>
                    <p className="text-[11px] text-gray-500 truncate">{preset.url}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
            <button
              type="submit"
              disabled={saving || !trimmedUrl}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#94cb3d] text-black font-semibold text-sm hover:bg-[#7fb32f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {saving ? "Saving..." : "Update Logo"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={resetting}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 text-sm transition-colors disabled:opacity-50"
            >
              {resetting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RotateCcw className="w-4 h-4" />
              )}
              Reset to Default
            </button>

            {hasUnsavedChanges && (
              <span className="text-xs text-amber-400 ml-auto">Unsaved changes</span>
            )}
          </div>
        </form>

        {/* Live Preview Card */}
        <div className="lg:col-span-5 bg-[#1a1a1a] border border-white/10 rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#94cb3d]" />
              Live Preview
            </h2>
            <span className="text-[11px] text-gray-500">Header / Footer Style</span>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-4">
            {/* Dark Header Preview */}
            <div className="rounded-xl bg-[#1e1e1e] border border-white/10 p-6 flex flex-col items-center justify-center min-h-[180px]">
              {!trimmedUrl ? (
                <p className="text-xs text-gray-500">Enter a URL to preview the logo</p>
              ) : previewError ? (
                <div className="text-center space-y-1">
                  <AlertCircle className="w-6 h-6 text-red-400 mx-auto" />
                  <p className="text-xs text-red-400">Unable to load media from this URL</p>
                </div>
              ) : isVideo ? (
                <video
                  key={trimmedUrl}
                  src={trimmedUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  onError={() => setPreviewError(true)}
                  className="max-h-28 max-w-full object-contain rounded"
                />
              ) : (
                <img
                  src={trimmedUrl}
                  alt="Logo Preview"
                  onError={() => setPreviewError(true)}
                  className="max-h-28 max-w-full object-contain"
                />
              )}
            </div>

            <p className="text-xs text-gray-500 text-center">
              Preview shown on the website&apos;s <code className="text-gray-300">#1e1e1e</code> dark header &amp; footer background.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
