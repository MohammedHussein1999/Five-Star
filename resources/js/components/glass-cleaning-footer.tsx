import { Link } from '@inertiajs/react';
import { Facebook, Twitter, Instagram, MessageCircle, Mail, MapPin, Phone, ArrowUp } from 'lucide-react';

export default function Footer() {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer dir="rtl" className="relative border-t border-gray-200 bg-gradient-to-b from-gray-950 via-slate-900 to-black text-gray-100">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-600/20 to-cyan-500/10 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-600/20 to-blue-500/10 rounded-full blur-3xl opacity-50"></div>
            </div>

            <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-12 md:grid-cols-4">
                    {/* About */}
                    <div>
                        <div className="mb-4 flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
                                <span className="text-lg font-black text-white">🪟</span>
                            </div>
                            <h3 className="text-lg font-black text-white">كلين جلاس</h3>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            شركة متخصصة في تنظيف الواجهات الزجاجية للشركات والمباني التجارية بأعلى معايير الجودة والسلامة
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="mb-6 font-black text-white">الروابط السريعة</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/" className="text-gray-400 transition-colors hover:text-blue-400 font-medium">
                                    الرئيسية
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="text-gray-400 transition-colors hover:text-blue-400 font-medium">
                                    الخدمات
                                </Link>
                            </li>
                            <li>
                                <Link href="/gallery" className="text-gray-400 transition-colors hover:text-blue-400 font-medium">
                                    أعمالنا
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-400 transition-colors hover:text-blue-400 font-medium">
                                    اتصل بنا
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="mb-6 font-black text-white">خدماتنا</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="text-gray-400 hover:text-gray-300 transition-colors cursor-pointer font-medium">تنظيف الواجهات الزجاجية</li>
                            <li className="text-gray-400 hover:text-gray-300 transition-colors cursor-pointer font-medium">صيانة دورية</li>
                            <li className="text-gray-400 hover:text-gray-300 transition-colors cursor-pointer font-medium">تنظيف الأماكن المرتفعة</li>
                            <li className="text-gray-400 hover:text-gray-300 transition-colors cursor-pointer font-medium">خدمات الطوارئ 24/7</li>
                        </ul>
                    </div>

                    {/* Contact & Social */}
                    <div>
                        <h4 className="mb-6 font-black text-white">تواصل معنا</h4>
                        <div className="space-y-4 text-sm mb-8">
                            <div className="flex items-center gap-3 text-gray-400 hover:text-gray-300 transition-colors cursor-pointer">
                                <Phone className="h-5 w-5 flex-shrink-0 text-blue-500" />
                                <span className="font-medium">+966 50 123 4567</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-400 hover:text-gray-300 transition-colors cursor-pointer">
                                <Mail className="h-5 w-5 flex-shrink-0 text-blue-500" />
                                <span className="font-medium">info@cleaningservices.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-400 hover:text-gray-300 transition-colors cursor-pointer">
                                <MapPin className="h-5 w-5 flex-shrink-0 text-blue-500" />
                                <span className="font-medium">الرياض، السعودية</span>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="flex gap-3">
                            <a href="#" className="group p-3 rounded-lg bg-gray-800/50 hover:bg-blue-600/30 transition-all">
                                <Facebook className="h-5 w-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                            </a>
                            <a href="#" className="group p-3 rounded-lg bg-gray-800/50 hover:bg-blue-400/30 transition-all">
                                <Twitter className="h-5 w-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                            </a>
                            <a href="#" className="group p-3 rounded-lg bg-gray-800/50 hover:bg-pink-600/30 transition-all">
                                <Instagram className="h-5 w-5 text-gray-400 group-hover:text-pink-400 transition-colors" />
                            </a>
                            <a href="#" className="group p-3 rounded-lg bg-gray-800/50 hover:bg-green-600/30 transition-all">
                                <MessageCircle className="h-5 w-5 text-gray-400 group-hover:text-green-400 transition-colors" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-12 border-t border-gray-800"></div>

                {/* Bottom */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-gray-400">© 2026 كلين جلاس. جميع الحقوق محفوظة</p>
                    <button
                        onClick={scrollToTop}
                        className="group p-2 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 transition-all"
                    >
                        <ArrowUp className="h-5 w-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                    </button>
                </div>
            </div>
        </footer>
    );
}
