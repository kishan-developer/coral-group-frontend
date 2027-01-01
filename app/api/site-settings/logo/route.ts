import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const DEFAULT_LOGO_URL =
  'https://res.cloudinary.com/drmpv5vne/video/upload/v1798785964/coral_group_new_year_2027_inxhfb.mp4';

const SETTINGS_FILE = path.join(process.cwd(), 'data', 'site-settings.json');

interface SiteSettings {
  logoUrl: string;
  updatedAt: string | null;
}

async function readSettings(): Promise<SiteSettings> {
  try {
    const raw = await fs.readFile(SETTINGS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      logoUrl: typeof parsed.logoUrl === 'string' && parsed.logoUrl.trim() ? parsed.logoUrl.trim() : DEFAULT_LOGO_URL,
      updatedAt: parsed.updatedAt || null,
    };
  } catch {
    return {
      logoUrl: DEFAULT_LOGO_URL,
      updatedAt: null,
    };
  }
}

async function writeSettings(settings: SiteSettings): Promise<void> {
  await fs.mkdir(path.dirname(SETTINGS_FILE), { recursive: true });
  await fs.writeFile(SETTINGS_FILE, JSON.stringify(settings, null, 2), 'utf-8');
}

function isValidLogoUrl(url: string): boolean {
  if (url.startsWith('/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    const settings = await readSettings();
    return NextResponse.json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error('Error reading logo settings:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to load logo settings' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const logoUrl = typeof body?.logoUrl === 'string' ? body.logoUrl.trim() : '';

    if (!logoUrl) {
      return NextResponse.json(
        { success: false, message: 'Logo URL is required' },
        { status: 400 }
      );
    }

    if (!isValidLogoUrl(logoUrl)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid http(s) URL or relative path starting with /' },
        { status: 400 }
      );
    }

    const updated: SiteSettings = {
      logoUrl,
      updatedAt: new Date().toISOString(),
    };

    await writeSettings(updated);

    return NextResponse.json({
      success: true,
      message: 'Logo updated successfully',
      data: updated,
    });
  } catch (error) {
    console.error('Error saving logo settings:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update logo settings' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  return PUT(request);
}

export async function DELETE() {
  try {
    const reset: SiteSettings = {
      logoUrl: DEFAULT_LOGO_URL,
      updatedAt: new Date().toISOString(),
    };
    await writeSettings(reset);
    return NextResponse.json({
      success: true,
      message: 'Logo reset to default',
      data: reset,
    });
  } catch (error) {
    console.error('Error resetting logo settings:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to reset logo settings' },
      { status: 500 }
    );
  }
}
