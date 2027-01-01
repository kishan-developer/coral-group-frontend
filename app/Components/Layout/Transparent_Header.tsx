"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Home,
    MapPinHouse,
    ServerIcon,
    Mail,
    Menu,
    X,
    ChevronDown,
    LucideNewspaper,
    MenuIcon,
    HomeIcon,
    BotOffIcon,
    CalendarSearch,
    User,
    Contact,
    Facebook,
    Instagram,
    Youtube,
    Linkedin,
    Twitter,
    Expand,
    Shrink,
} from "lucide-react";
import ThemeToggle from "@/app/ThemeToggle";
import SiteLogo from "@/app/Components/Shared/SiteLogo";


type NavItem = {
    icon: any;
    label: string;
    href?: string;
    submenu?: { label: string; href: string }[];
};

export default function Transparent_Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openSubmenu, setOpenSubmenu] = useState<number | null>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const toggleFullscreen = () => {
        setIsFullscreen(!isFullscreen);
        if (!isFullscreen) {
            document.documentElement.requestFullscreen?.();
        } else {
            document.exitFullscreen?.();
        }
    };

    // Listen for fullscreen changes (e.g., when user presses Esc)
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    const navItems: NavItem[] = [
        // { icon: Home, label: "Home", href: "/" },

        {
            icon: MapPinHouse,
            label: "Company",
            href: "/",
            submenu: [
                { label: "About Us", href: "/company/about" },
                { label: "Team Members", href: "/company/team_members" },
                { label: "Projects", href: "/company/projects" },
                { label: "Gallery", href: "/company/gallery" },
                // { label: "Events", href: "/news/events" },
                { label: "Blogs", href: "/blog" },
            ],
        },
        {
            icon: ServerIcon,
            label: "Verticals",
            href: "/verticals",
            submenu: [
                { label: "Coral Greens Buildtech", href: "/verticals/coral_greens_buildtech" },
                { label: "Coral Fashion Emporio", href: "/verticals/coral_fashion_emporio" },
                { label: "Coral Exports", href: "/verticals/coral_exports" },
                { label: "Coral Hotels and Resorts", href: "/verticals/coral_hotels_and_resorts" },
                { label: "Coral Foundation", href: "/verticals/coral_foundation" },
            ],
        },

        {
            icon: LucideNewspaper,
            label: "Directors",
            submenu: [
                // { label: "Mr. Anas Ansari", href: "/directors/anas_ansari" },
                { label: "Mr. Khalid Ansari", href: "/directors/khalid_ansari" },
                // { label: "Mrs. Aisha Ansari", href: "/directors/aisha_ansari" },
                // { label: "Mrs. Rumana Ansari", href: "/directors/rumana_ansari" },
                // { label: "Mrs. Aamir Ansari", href: "/directors/aamir_ansari" },
            ],
        },
        // { icon: Mail, label: "Contact", href: "/contact" },
        // { icon: Instagram, label: "Social Media", href: "/social_media" },
        // { icon: User, label: "Careers", href: "/company/careers" },
        { icon: Contact, label: "Contact", href: "/contact" },
    ];

    const toggleMobileSubmenu = (idx: number) => {
        setOpenSubmenu(openSubmenu === idx ? null : idx);
    };

    return (
        <header id="header" className="bg-[#1e1e1e]/90 md:bg-[#1e1e1e]/80 backdrop-blur-md fixed w-full top-0 left-0 z-[200] border-b border-white/5">

            {/* Desktop Top Bar */}
            <div className="hidden md:flex max-w-7xl mx-auto text-white pt-2.5 pb-1 w-full items-center justify-between text-xs lg:text-sm px-6 lg:px-8">
                <div className="flex items-center gap-2.5">
                    <a href="https://www.facebook.com/coralgroupoff" className="w-8 h-8 bg-[#94cc3c]/60 hover:bg-[#94cc3c] hover:text-black rounded-lg flex items-center justify-center transition">
                        <Facebook className="w-4 h-4" />
                    </a>
                    <a href="https://www.instagram.com/coralgroupoff?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="w-8 h-8 bg-[#94cc3c]/60 hover:bg-[#94cc3c] hover:text-black rounded-lg flex items-center justify-center transition">
                        <Instagram className="w-4 h-4" />
                    </a>
                    <a href="https://www.linkedin.com/company/coralgroupoff/posts/?feedView=all" className="w-8 h-8 bg-[#94cc3c]/60 hover:bg-[#94cc3c] hover:text-black rounded-lg flex items-center justify-center transition">
                        <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="https://www.youtube.com/@CoralGroupVns" className="w-8 h-8 bg-[#94cc3c]/60 hover:bg-[#94cc3c] hover:text-black rounded-lg flex items-center justify-center transition">
                        <Youtube className="w-4 h-4" />
                    </a>
                </div>
                <div className="flex items-center text-gray-200">
                    Phone : (+91) 780-000-0097 | Email : info@coral-group.in
                </div>
            </div>

            {/* Logo & Mobile Menu Row */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-2.5 md:py-1.5">
                <div className="flex items-center justify-between w-full gap-3">

                    {/* Desktop Left Spacer */}
                    <div className="hidden md:flex items-center w-[20%]" />

                    {/* Logo */}
                    <Link href="/" className="flex flex-1 items-center justify-start md:justify-center min-w-0 py-0.5">
                        <SiteLogo
                            alt="logo"
                            className="h-12 sm:h-14 md:h-16 w-auto max-w-[230px] sm:max-w-[280px] md:max-w-[340px] object-contain"
                        />
                    </Link>

                    {/* Desktop Right Actions */}
                    <div className="hidden md:flex items-center justify-end gap-4 w-[20%]">
                        {/* Fullscreen Toggle Button */}
                        <button
                            onClick={toggleFullscreen}
                            className="p-2 text-white hover:text-[#94cb3d] hover:bg-white/10 rounded-lg transition-all"
                            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                        >
                            {isFullscreen ? (
                                <Shrink className="w-5 h-5" />
                            ) : (
                                <Expand className="w-5 h-5" />
                            )}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle navigation menu"
                        className="md:hidden flex-shrink-0 p-2 rounded-lg text-[#94cb3d] hover:bg-white/10 transition-colors"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Desktop Navigation Row */}
            <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="flex items-center justify-center h-12">

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8 relative">
                        {navItems.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <div key={item.label} className="relative group">
                                    <Link
                                        href={item.href || "#"}
                                        className="flex items-center gap-2 text-gray-700 hover:text-[#94cb3d] transition"
                                    >
                                        <Icon className="w-4 h-4 text-white" />
                                        <span className="uppercase text-white">{item.label}</span>
                                        {item.submenu && (
                                            <ChevronDown className="w-4 h-4 mt-[2px] text-white" />
                                        )}
                                    </Link>

                                    {/* Desktop Submenu */}
                                    {item.submenu && (
                                        <div className="invisible w-64 px-5 opacity-0 group-hover:visible group-hover:opacity-100 transition-all absolute left-0 mt-0 bg-[#1e1e1e] border border-white/10 text-white shadow-xl rounded-lg p-4 z-[200]">
                                            {item.submenu.map((sub, subIdx) => (
                                                <Link
                                                    key={`${item.label}-${subIdx}`}
                                                    href={sub.href}
                                                    className="block text-gray-300 hover:text-[#94cb3d] py-2 text-sm"
                                                >
                                                    {sub.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </nav>


                    {/* Mobile Menu Button */}
                    {/* <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-white hover:bg-gray-900"
                    >
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button> */}
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-[#1e1e1e]/95 backdrop-blur-md border-b border-white/10 text-white w-full absolute left-0 top-full z-[150] max-h-[calc(100vh-5rem)] overflow-y-auto">
                    <nav className="px-4 py-4">

                        {navItems.map((item, idx) => {
                            const Icon = item.icon;

                            return (
                                <div key={item.label} className="mb-2 border-b border-white/5 pb-2 last:border-b-0">
                                    {item.submenu ? (
                                        <>
                                            <button
                                                type="button"
                                                className="flex w-full items-center justify-between text-gray-200 hover:text-[#94cb3d] py-2.5"
                                                onClick={() => toggleMobileSubmenu(idx)}
                                            >
                                                <span className="flex items-center gap-3">
                                                    <Icon className="w-5 h-5 text-[#94cb3d]" />
                                                    <span className="font-medium">{item.label}</span>
                                                </span>

                                                <ChevronDown
                                                    className={`w-4 h-4 transition-transform ${openSubmenu === idx ? "rotate-180" : ""}`}
                                                />
                                            </button>

                                            {openSubmenu === idx && (
                                                <div className="pl-8 space-y-1.5 mt-1 pb-2">
                                                    {item.submenu.map((sub, subIdx) => (
                                                        <Link
                                                            key={`${item.label}-${subIdx}`}
                                                            href={sub.href}
                                                            className="block text-gray-300 hover:text-[#94cb3d] py-1.5 text-sm"
                                                            onClick={() => setMobileMenuOpen(false)}
                                                        >
                                                            {sub.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <Link
                                            href={item.href || "#"}
                                            className="flex w-full items-center gap-3 text-gray-200 hover:text-[#94cb3d] py-2.5 font-medium"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            <Icon className="w-5 h-5 text-[#94cb3d]" />
                                            <span>{item.label}</span>
                                        </Link>
                                    )}
                                </div>
                            );
                        })}

                        <div className="pt-3 mt-2 border-t border-white/10 text-xs text-gray-400 space-y-1">
                            <p>Phone: (+91) 780-000-0097</p>
                            <p>Email: info@coral-group.in</p>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}
