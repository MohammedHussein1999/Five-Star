import { Link } from '@inertiajs/react';
import {
    Facebook,
    Instagram,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Twitter,
} from 'lucide-react';

export default function Footer() {
    return (
        <footer
            dir="rtl"
            className="border-t border-gray-200 bg-gray-900 text-gray-100"
        >
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-12 md:grid-cols-4">
                    {/* About */}
                    <div>
                        <div className="mb-4 flex items-center gap-2">
                            <div className="text-3xl">🪟</div>
                            <h3 className="text-lg font-bold">كلين جلاس</h3>
                        </div>
                        <p className="text-sm text-gray-400">
                            شركة متخصصة في تنظيف الواجهات الزجاجية للشركات
                            والمباني التجارية بأعلى معايير الجودة والسلامة
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="mb-4 font-bold">روابط سريعة</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/"
                                    className="text-gray-400 transition-colors hover:text-white"
                                >
                                    الرئيسية
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services"
                                    className="text-gray-400 transition-colors hover:text-white"
                                >
                                    الخدمات
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/gallery"
                                    className="text-gray-400 transition-colors hover:text-white"
                                >
                                    أعمالنا
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="text-gray-400 transition-colors hover:text-white"
                                >
                                    اتصل بنا
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="mb-4 font-bold">خدماتنا</h4>
                        <ul className="space-y-2 text-sm">
                            <li className="text-gray-400">
                                تنظيف الواجهات الزجاجية
                            </li>
                            <li className="text-gray-400">صيانة دورية</li>
                            <li className="text-gray-400">
                                تنظيف الأماكن المرتفعة
                            </li>
                            <li className="text-gray-400">
                                خدمات الطوارئ 24/7
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Social */}
                    <div>
                        <h4 className="mb-4 font-bold">تواصل معنا</h4>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center gap-2 text-gray-400">
                                <Phone className="h-4 w-4" />
                                <span>+966 50 123 4567</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-400">
                                <Mail className="h-4 w-4" />
                                <span>info@cleaningservices.com</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-400">
                                <MapPin className="h-4 w-4" />
                                <span>الرياض، السعودية</span>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="mt-4 flex gap-3">
                            <a
                                href="#"
                                className="text-gray-400 transition-colors hover:text-white"
                            >
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 transition-colors hover:text-white"
                            >
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 transition-colors hover:text-white"
                            >
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 transition-colors hover:text-white"
                            >
                                <MessageCircle className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
                    <p>© 2026 كلين جلاس. جميع الحقوق محفوظة</p>
                </div>
            </div>
        </footer>
    );
}
