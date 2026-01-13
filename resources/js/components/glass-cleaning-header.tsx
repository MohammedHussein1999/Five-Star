import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { href: '/', label: 'الرئيسية' },
        { href: '/services', label: 'الخدمات' },
        { href: '/about', label: 'عن الشركة' },
        { href: '/team', label: 'الفريق' },
        { href: '/pricing', label: 'التسعير' },
        { href: '/blog', label: 'المدونة' },
        { href: '/gallery', label: 'أعمالنا' },
        { href: '/contact', label: 'اتصل بنا' },
    ];

    return (
        <header
            dir="rtl"
            className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between py-4">
                    {/* Logo */}
                    <Link href="/" className="group flex items-center gap-3">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 opacity-0 blur-lg transition-opacity group-hover:opacity-100"></div>
                            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg">
                                <span className="text-lg font-black text-white">
                                    🪟
                                </span>
                            </div>
                        </div>
                        <div>
                            <h1 className="text-lg font-black text-gray-950 transition-colors group-hover:text-blue-600">
                                Five Star
                            </h1>
                            <p className="text-xs text-gray-500 transition-colors group-hover:text-gray-700">
                                خدمات التنظيف المتخصصة
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-1 md:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="rounded-lg px-4 py-2 font-semibold text-gray-700 transition-all hover:bg-blue-50 hover:text-blue-600"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            className="ml-4 transform rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-2 font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl"
                        >
                            اطلب عرض سعر
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100 md:hidden"
                    >
                        {isOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <nav className="space-y-2 border-t border-gray-200 py-4 md:hidden">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block rounded-lg px-4 py-2 font-semibold text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            className="block rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-2 text-center font-semibold text-white transition-all hover:from-blue-700 hover:to-blue-800"
                            onClick={() => setIsOpen(false)}
                        >
                            اطلب عرض سعر
                        </Link>
                    </nav>
                )}
            </div>
        </header>
    );
}
