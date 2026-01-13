import GlassCleaningLayout from '@/layouts/glass-cleaning-layout';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Award,
    Check,
    Clock,
    Droplet,
    Microscope,
    Shield,
    Sparkles,
    Users,
    Wind,
    Wrench,
    Zap,
} from 'lucide-react';
import { useState } from 'react';

export default function Services() {
    const [expandedTier, setExpandedTier] = useState<number | null>(null);

    const services = [
        {
            title: 'تنظيف الواجهات الزجاجية',
            description:
                'تنظيف شامل وآمن لجميع أنواع الواجهات الزجاجية للمباني التجارية والسكنية',
            features: [
                'تنظيف يومي',
                'تنظيف أسبوعي',
                'تنظيف شهري',
                'تنظيف حسب الحاجة',
            ],
            icon: Sparkles,
            color: 'from-blue-500 to-cyan-500',
            bgColor: 'from-blue-50 to-cyan-50',
        },
        {
            title: 'صيانة دورية',
            description:
                'برامج صيانة منتظمة ومخطط لها للحفاظ على نظافة واجهاتك طوال العام',
            features: [
                'جدول صيانة مخطط',
                'متابعة دورية',
                'إصلاحات سريعة',
                'فحص شامل',
            ],
            icon: Wrench,
            color: 'from-indigo-500 to-purple-500',
            bgColor: 'from-indigo-50 to-purple-50',
        },
        {
            title: 'تنظيف الأماكن المرتفعة',
            description:
                'استخدام معدات آمنة ومتطورة لتنظيف الواجهات العالية والمرتفعة',
            features: [
                'معدات سلامة عالمية',
                'فريق مدرب',
                'تأمين شامل',
                'سرعة التنفيذ',
            ],
            icon: Shield,
            color: 'from-amber-500 to-orange-500',
            bgColor: 'from-amber-50 to-orange-50',
        },
        {
            title: 'تنظيف الواجهات المعدنية',
            description:
                'تنظيف متخصص لواجهات الألومنيوم والحديد والستانلس ستيل',
            features: [
                'تنظيف احترافي',
                'حماية من الصدأ',
                'لمعان دائم',
                'صيانة دورية',
            ],
            icon: Sparkles,
            color: 'from-slate-500 to-gray-500',
            bgColor: 'from-slate-50 to-gray-50',
        },
        {
            title: 'خدمات التلميع والتجفيف',
            description: 'تلميع وتجفيف احترافي لضمان مظهر لامع وخالي من الآثار',
            features: [
                'منتجات آمنة',
                'نتائج مضمونة',
                'بدون آثار',
                'طويل الأمد',
            ],
            icon: Zap,
            color: 'from-yellow-500 to-amber-500',
            bgColor: 'from-yellow-50 to-amber-50',
        },
        {
            title: 'خدمات الطوارئ 24/7',
            description:
                'خدمات طوارئ متاحة على مدار الساعة لحالات الطوارئ والحوادث',
            features: ['متاح 24/7', 'استجابة سريعة', 'فريق احترافي', 'حل سريع'],
            icon: Clock,
            color: 'from-rose-500 to-pink-500',
            bgColor: 'from-rose-50 to-pink-50',
        },
    ];

    const cleaningLayers = [
        {
            id: 1,
            title: 'التنظيف الأساسي - الطبقة الأولى',
            description: 'التنظيف السطحي العام',
            icon: Wind,
            color: 'from-blue-500 to-cyan-500',
            details: [
                'إزالة الغبار والرطوبة السطحية',
                'تنظيف العناصر الخارجية',
                'مسح سريع وفعال',
                'مناسب للصيانة الدورية',
            ],
            tools: ['خرطوم هواء', 'ممسحات ناعمة', 'فرش متخصصة'],
            frequency: 'أسبوعي',
            coverage: '100%',
            time: '2-3 ساعات',
            price: '500',
        },
        {
            id: 2,
            title: 'التنظيف المعمق - الطبقة الثانية',
            description: 'تنظيف شامل مع إزالة الأوساخ المتراكمة',
            icon: Droplet,
            color: 'from-indigo-500 to-purple-500',
            details: [
                'استخدام مواد تنظيف آمنة',
                'تنظيف عميق للزجاج',
                'إزالة الأوساخ القديمة',
                'ضمان نتائج واضحة',
            ],
            tools: ['سائل تنظيف متخصص', 'ممسحات احترافية', 'ماء معالج'],
            frequency: 'شهري',
            coverage: '100%',
            time: '4-6 ساعات',
            price: '1500',
        },
        {
            id: 3,
            title: 'التنظيف الاحترافي - الطبقة الثالثة',
            description: 'تنظيف متقدم مع معالجة متخصصة',
            icon: Sparkles,
            color: 'from-amber-500 to-orange-500',
            details: [
                'معالجة بمواد احترافية عالية الجودة',
                'تنظيف الإطارات والحواف',
                'معالجة البقع العنيدة',
                'لمعان مثالي',
            ],
            tools: ['مواد احترافية مستوردة', 'معدات متقدمة', 'فريق متخصص'],
            frequency: 'فصلي',
            coverage: '100%',
            time: '8-10 ساعات',
            price: '3500',
        },
        {
            id: 4,
            title: 'التنظيف العميق - الطبقة الرابعة',
            description: 'تنظيف كامل مع معالجة حماية',
            icon: Microscope,
            color: 'from-green-500 to-emerald-500',
            details: [
                'تنظيف عميق على المستوى الجزيئي',
                'إزالة الملح والرطوبة',
                'معالجة حماية ضد العوامل الجوية',
                'طبقة حماية دائمة',
            ],
            tools: ['تكنولوجيا متقدمة', 'مواد حماية عالمية', 'معدات متخصصة'],
            frequency: 'نصف سنوي',
            coverage: '100%',
            time: '12-15 ساعة',
            price: '5500',
        },
    ];

    return (
        <GlassCleaningLayout>
            <Head title="خدماتنا - Five Star" />

            <div dir="rtl" className="min-h-screen bg-slate-50">
                {/* Header */}
                <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800"></div>
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
                        <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
                    </div>

                    <div className="relative mx-auto max-w-4xl text-center">
                        <h1 className="mb-4 text-5xl font-black text-white sm:text-6xl">
                            خدماتنا الاحترافية
                        </h1>
                        <p className="text-xl text-blue-100">
                            نقدم مجموعة شاملة من خدمات التنظيف والصيانة المتخصصة
                        </p>
                    </div>
                </section>

                {/* Services Grid */}
                <section className="px-4 py-20 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {services.map((service, idx) => {
                                const Icon = service.icon;
                                return (
                                    <div
                                        key={idx}
                                        className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl"
                                    >
                                        <div
                                            className={`absolute inset-0 bg-gradient-to-br ${service.bgColor} opacity-0 transition-opacity duration-300 group-hover:opacity-50`}
                                        ></div>

                                        <div className="relative">
                                            <div
                                                className={`mb-4 inline-flex rounded-lg bg-gradient-to-br p-3 ${service.color}`}
                                            >
                                                <Icon className="h-6 w-6 text-white" />
                                            </div>

                                            <h3 className="mb-3 text-xl font-bold text-gray-950">
                                                {service.title}
                                            </h3>

                                            <p className="mb-6 leading-relaxed text-gray-600">
                                                {service.description}
                                            </p>

                                            <ul className="space-y-3">
                                                {service.features.map(
                                                    (feature, i) => (
                                                        <li
                                                            key={i}
                                                            className="flex items-center gap-3 text-sm text-gray-700"
                                                        >
                                                            <div className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                                                            {feature}
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Cleaning Layers Section */}
                <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-16 text-center">
                            <h2 className="mb-4 text-4xl font-black text-gray-950 sm:text-5xl">
                                طبقات التنظيف المتقدمة
                            </h2>
                            <p className="mx-auto max-w-2xl text-lg text-gray-600">
                                نقدم 4 طبقات تنظيف متدرجة لضمان حصولك على الجودة
                                التي تستحقها
                            </p>
                        </div>

                        <div className="space-y-4">
                            {cleaningLayers.map((layer) => {
                                const Icon = layer.icon;
                                return (
                                    <div
                                        key={layer.id}
                                        className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:shadow-lg"
                                    >
                                        <button
                                            onClick={() =>
                                                setExpandedTier(
                                                    expandedTier === layer.id
                                                        ? null
                                                        : layer.id,
                                                )
                                            }
                                            className="w-full"
                                        >
                                            <div
                                                className={`flex items-center gap-4 p-6 transition-colors ${
                                                    expandedTier === layer.id
                                                        ? 'bg-gradient-to-r ' +
                                                          layer.color
                                                        : 'bg-gray-50 hover:bg-gray-100'
                                                }`}
                                            >
                                                <div
                                                    className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${layer.color} flex-shrink-0 text-white`}
                                                >
                                                    <Icon className="h-6 w-6" />
                                                </div>

                                                <div className="flex-1 text-right">
                                                    <h3
                                                        className={`text-lg font-bold ${
                                                            expandedTier ===
                                                            layer.id
                                                                ? 'text-white'
                                                                : 'text-gray-900'
                                                        }`}
                                                    >
                                                        {layer.title}
                                                    </h3>
                                                    <p
                                                        className={`text-sm ${
                                                            expandedTier ===
                                                            layer.id
                                                                ? 'text-white/80'
                                                                : 'text-gray-600'
                                                        }`}
                                                    >
                                                        {layer.description}
                                                    </p>
                                                </div>

                                                <div
                                                    className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform ${
                                                        expandedTier ===
                                                        layer.id
                                                            ? 'rotate-180 bg-white/20'
                                                            : 'bg-gray-200'
                                                    }`}
                                                >
                                                    <ArrowRight
                                                        className={`h-5 w-5 ${
                                                            expandedTier ===
                                                            layer.id
                                                                ? 'text-white'
                                                                : 'text-gray-600'
                                                        }`}
                                                    />
                                                </div>
                                            </div>
                                        </button>

                                        {/* Expanded Content */}
                                        {expandedTier === layer.id && (
                                            <div className="border-t border-gray-200 p-6">
                                                <div className="grid gap-6 md:grid-cols-2">
                                                    <div>
                                                        <h4 className="mb-4 font-bold text-gray-900">
                                                            المميزات:
                                                        </h4>
                                                        <ul className="space-y-2">
                                                            {layer.details.map(
                                                                (
                                                                    detail,
                                                                    idx,
                                                                ) => (
                                                                    <li
                                                                        key={
                                                                            idx
                                                                        }
                                                                        className="flex items-start gap-3 text-sm text-gray-700"
                                                                    >
                                                                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                                                                        {detail}
                                                                    </li>
                                                                ),
                                                            )}
                                                        </ul>
                                                    </div>

                                                    <div className="space-y-4">
                                                        <div className="rounded-lg bg-gray-50 p-4">
                                                            <h4 className="mb-3 font-bold text-gray-900">
                                                                المعدات
                                                                المستخدمة:
                                                            </h4>
                                                            <ul className="space-y-2">
                                                                {layer.tools.map(
                                                                    (
                                                                        tool,
                                                                        idx,
                                                                    ) => (
                                                                        <li
                                                                            key={
                                                                                idx
                                                                            }
                                                                            className="text-sm text-gray-700"
                                                                        >
                                                                            •{' '}
                                                                            {
                                                                                tool
                                                                            }
                                                                        </li>
                                                                    ),
                                                                )}
                                                            </ul>
                                                        </div>

                                                        <div className="grid grid-cols-3 gap-3">
                                                            <div className="rounded-lg bg-blue-50 p-3 text-center">
                                                                <p className="text-xs font-semibold text-gray-600">
                                                                    التكرار
                                                                </p>
                                                                <p className="mt-1 font-bold text-blue-600">
                                                                    {
                                                                        layer.frequency
                                                                    }
                                                                </p>
                                                            </div>
                                                            <div className="rounded-lg bg-green-50 p-3 text-center">
                                                                <p className="text-xs font-semibold text-gray-600">
                                                                    الوقت
                                                                </p>
                                                                <p className="mt-1 font-bold text-green-600">
                                                                    {layer.time}
                                                                </p>
                                                            </div>
                                                            <div className="rounded-lg bg-amber-50 p-3 text-center">
                                                                <p className="text-xs font-semibold text-gray-600">
                                                                    السعر
                                                                </p>
                                                                <p className="mt-1 font-bold text-amber-600">
                                                                    {
                                                                        layer.price
                                                                    }
                                                                    ﷼
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="px-4 py-20 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-16 text-center">
                            <h2 className="mb-4 text-4xl font-black text-gray-950 sm:text-5xl">
                                الأسباب التي تجعلنا الخيار الأفضل
                            </h2>
                            <p className="mx-auto max-w-2xl text-lg text-gray-600">
                                نجمع بين الخبرة والابتكار والالتزام بأعلى
                                المعايير
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {[
                                {
                                    icon: Award,
                                    title: 'شهادات دولية',
                                    description:
                                        'نحمل شهادات ISO والمعايير الدولية للجودة',
                                    gradient: 'from-amber-500 to-orange-500',
                                },
                                {
                                    icon: Users,
                                    title: 'فريق محترف',
                                    description: 'فريق مدرب ومتخصص بخبرة سنوات',
                                    gradient: 'from-blue-500 to-cyan-500',
                                },
                                {
                                    icon: Shield,
                                    title: 'السلامة أولاً',
                                    description:
                                        'استخدام أحدث معدات السلامة والحماية',
                                    gradient: 'from-green-500 to-emerald-500',
                                },
                                {
                                    icon: Zap,
                                    title: 'تنفيذ سريع',
                                    description:
                                        'تنفيذ احترافي وسريع لجميع الخدمات',
                                    gradient: 'from-purple-500 to-pink-500',
                                },
                            ].map((item, idx) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={idx}
                                        className="group relative overflow-hidden rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg"
                                    >
                                        <div
                                            className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 transition-opacity group-hover:opacity-5`}
                                        ></div>

                                        <div className="relative">
                                            <div
                                                className={`mb-4 inline-flex rounded-lg bg-gradient-to-br p-3 ${item.gradient}`}
                                            >
                                                <Icon className="h-6 w-6 text-white" />
                                            </div>
                                            <h3 className="mb-2 text-lg font-bold text-gray-950">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm leading-relaxed text-gray-600">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900"></div>
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
                        <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
                    </div>

                    <div className="relative mx-auto max-w-2xl text-center">
                        <h2 className="mb-4 text-4xl font-black text-white sm:text-5xl">
                            مستعد للبدء؟
                        </h2>
                        <p className="mb-8 text-lg text-blue-100">
                            تواصل معنا اليوم واحصل على عرض سعر مخصص لخدماتنا
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5 font-semibold text-blue-600 shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            اتصل بنا الآن
                            <ArrowRight className="h-5 w-5" />
                        </Link>
                    </div>
                </section>
            </div>
        </GlassCleaningLayout>
    );
}
