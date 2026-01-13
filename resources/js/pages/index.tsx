import GlassCleaningLayout from '@/layouts/glass-cleaning-layout';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle,
    Phone,
    Shield,
    Star,
    Zap,
} from 'lucide-react';

export default function Home() {
    return (
        <GlassCleaningLayout>
            <Head title="الرئيسية - تنظيف الوجهات الزجاجية" />

            <div dir="rtl" className="min-h-screen bg-slate-50">
                {/* Hero Section */}
                <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
                    {/* Background Elements */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-400/30 to-cyan-300/20 blur-3xl"></div>
                        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-400/30 to-blue-300/20 blur-3xl"></div>
                    </div>

                    <div className="relative mx-auto max-w-5xl text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 px-4 py-2 backdrop-blur-sm">
                            <Star className="h-4 w-4 text-blue-600" />
                            <span className="text-sm font-semibold text-blue-700">
                                خدمات احترافية معتمدة
                            </span>
                        </div>

                        <h1 className="mb-6 bg-gradient-to-b from-gray-950 to-gray-700 bg-clip-text text-5xl font-black text-transparent sm:text-6xl lg:text-7xl">
                            تنظيف وجهات زجاجية
                            <span className="block bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                                احترافية وآمنة
                            </span>
                        </h1>

                        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
                            نحن متخصصون في تنظيف واجهات المباني والنوافذ
                            الزجاجية للشركات الكبرى مع أعلى معايير الجودة
                            والسلامة الدولية
                        </p>

                        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
                            <Link
                                href="/services"
                                className="group inline-flex transform items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-3.5 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl"
                            >
                                استكشف الخدمات
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-blue-200 bg-white px-8 py-3.5 font-semibold text-blue-600 shadow-md transition-all duration-200 hover:border-blue-400 hover:shadow-lg"
                            >
                                <Phone className="h-5 w-5" />
                                اتصل الآن
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
                            لماذا تختارنا؟
                        </h2>
                        <div className="grid gap-6 md:grid-cols-3">
                            {[
                                {
                                    title: 'خبرة 15 سنة',
                                    description:
                                        'فريق متخصص وذو خبرة عالية في تنظيف الواجهات الزجاجية',
                                    icon: Star,
                                    gradient: 'from-amber-500 to-orange-500',
                                },
                                {
                                    title: 'معايير السلامة الدولية',
                                    description:
                                        'نستخدم أحدث معدات السلامة والتقنيات الحديثة',
                                    icon: Shield,
                                    gradient: 'from-green-500 to-emerald-500',
                                },
                                {
                                    title: 'أسعار منافسة',
                                    description:
                                        'أفضل أسعار مع ضمان جودة الخدمة',
                                    icon: Zap,
                                    gradient: 'from-purple-500 to-pink-500',
                                },
                            ].map((feature, idx) => {
                                const Icon = feature.icon;
                                return (
                                    <div
                                        key={idx}
                                        className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl"
                                    >
                                        <div
                                            className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-5`}
                                        ></div>

                                        <div
                                            className={`mb-4 inline-flex rounded-lg bg-gradient-to-br p-3 ${feature.gradient}`}
                                        >
                                            <Icon className="h-6 w-6 text-white" />
                                        </div>

                                        <h3 className="mb-3 text-xl font-bold text-gray-950">
                                            {feature.title}
                                        </h3>
                                        <p className="leading-relaxed text-gray-600">
                                            {feature.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Services Preview */}
                <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-16 text-center">
                            <h2 className="mb-4 text-4xl font-black text-gray-950 sm:text-5xl">
                                خدماتنا الرئيسية
                            </h2>
                            <p className="mx-auto max-w-2xl text-lg text-gray-600">
                                حلول شاملة لجميع احتياجات تنظيف الواجهات
                                الزجاجية
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    name: 'تنظيف الواجهات الزجاجية',
                                    desc: 'تنظيف شامل وآمن للواجهات',
                                    color: 'from-blue-500 to-cyan-500',
                                },
                                {
                                    name: 'صيانة دورية',
                                    desc: 'برامج صيانة منتظمة ومخطط لها',
                                    color: 'from-indigo-500 to-blue-500',
                                },
                                {
                                    name: 'تنظيف النوافذ العالية',
                                    desc: 'معدات آمنة للأماكن المرتفعة',
                                    color: 'from-purple-500 to-indigo-500',
                                },
                                {
                                    name: 'تنظيف الواجهات المعدنية',
                                    desc: 'تنظيف واجهات الألومنيوم والحديد',
                                    color: 'from-pink-500 to-rose-500',
                                },
                                {
                                    name: 'خدمات التلميع',
                                    desc: 'تلميع وتجفيف احترافي',
                                    color: 'from-orange-500 to-amber-500',
                                },
                                {
                                    name: 'خدمات طارئة',
                                    desc: 'خدمات طوارئ 24/7',
                                    color: 'from-red-500 to-pink-500',
                                },
                            ].map((service, idx) => (
                                <div
                                    key={idx}
                                    className="group relative overflow-hidden rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-gray-200 hover:shadow-lg"
                                >
                                    <div
                                        className={`absolute top-0 right-0 h-24 w-24 bg-gradient-to-br ${service.color} rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-10`}
                                    ></div>

                                    <div className="relative">
                                        <div className="mb-3 inline-flex rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 p-2 transition-colors group-hover:from-gray-100 group-hover:to-gray-200">
                                            <CheckCircle className="h-5 w-5 text-gray-700" />
                                        </div>
                                        <h3 className="mb-2 text-lg font-bold text-gray-950">
                                            {service.name}
                                        </h3>
                                        <p className="text-sm leading-relaxed text-gray-600">
                                            {service.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
                    {/* Background Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900"></div>
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
                        <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
                    </div>

                    <div className="relative mx-auto max-w-2xl text-center">
                        <h2 className="mb-4 text-4xl font-black text-white sm:text-5xl">
                            احصل على عرض سعر مجاني
                        </h2>
                        <p className="mb-8 text-lg leading-relaxed text-blue-100">
                            تواصل معنا الآن واحصل على عرض سعر مخصص لمشروعك بدون
                            التزام
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 transition-colors hover:bg-blue-50"
                        >
                            طلب عرض سعر
                        </Link>
                    </div>
                </section>
            </div>
        </GlassCleaningLayout>
    );
}
