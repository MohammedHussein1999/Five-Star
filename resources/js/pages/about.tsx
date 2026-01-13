import GlassCleaningLayout from '@/layouts/glass-cleaning-layout';
import { Head, Link } from '@inertiajs/react';
import { Globe, Heart, Shield, Users } from 'lucide-react';

export default function About() {
    const values = [
        {
            icon: Shield,
            title: 'الجودة والسلامة',
            description: 'معايير دولية عالية في كل عملية تنظيف',
        },
        {
            icon: Users,
            title: 'فريق محترف',
            description: 'متخصصون مدربون بأعلى المستويات',
        },
        {
            icon: Heart,
            title: 'الالتزام',
            description: 'التزام تام بمتطلبات العملاء والجودة',
        },
        {
            icon: Globe,
            title: 'الخبرة العالمية',
            description: 'سنوات من الخبرة بمعايير دولية',
        },
    ];

    const achievements = [
        { number: '500+', label: 'عميل راضي' },
        { number: '2000+', label: 'مشروع منجز' },
        { number: '15+', label: 'سنة خبرة' },
        { number: '98%', label: 'معدل الرضا' },
    ];

    return (
        <GlassCleaningLayout>
            <Head title="عن الشركة - Five Star" />

            <div dir="rtl" className="min-h-screen bg-slate-50">
                {/* Hero Section */}
                <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-400/30 to-cyan-300/20 blur-3xl"></div>
                        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-400/30 to-blue-300/20 blur-3xl"></div>
                    </div>

                    <div className="relative mx-auto max-w-5xl text-center">
                        <h1 className="mb-6 bg-gradient-to-b from-gray-950 to-gray-700 bg-clip-text text-5xl font-black text-transparent sm:text-6xl">
                            عن
                            <span className="block bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                                Five Star
                            </span>
                        </h1>

                        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
                            شركة رائدة في مجال تنظيف الواجهات الزجاجية والمباني
                            بخبرة تتجاوز 15 سنة وآلاف المشاريع الناجحة
                        </p>
                    </div>
                </section>

                {/* Story Section */}
                <section className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-5xl">
                        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
                            <div>
                                <h2 className="mb-6 text-3xl font-bold text-gray-900">
                                    قصتنا
                                </h2>
                                <p className="mb-4 leading-relaxed text-gray-600">
                                    بدأت رحلتنا من رؤية بسيطة: تقديم خدمات تنظيف
                                    احترافية تتميز بالجودة والسلامة. مع مرور
                                    الوقت، أصبحنا شركة رائدة موثوقة بها الشركات
                                    الكبرى والمؤسسات العملاقة.
                                </p>
                                <p className="mb-4 leading-relaxed text-gray-600">
                                    اليوم، نفخر بأننا قدمنا خدماتنا إلى أكثر من
                                    500 عميل وأنجزنا أكثر من 2000 مشروع بنجاح
                                    واحترافية عالية.
                                </p>
                                <p className="leading-relaxed text-gray-600">
                                    كل هذا بفضل فريق متخصص ومدرب، والتزام دائم
                                    بتحقيق أفضل النتائج لعملائنا الكرام.
                                </p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                {achievements.map((item, index) => (
                                    <div
                                        key={index}
                                        className="rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
                                    >
                                        <div className="mb-2 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-3xl font-bold text-transparent">
                                            {item.number}
                                        </div>
                                        <p className="text-gray-600">
                                            {item.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-5xl">
                        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
                            قيمنا الأساسية
                        </h2>

                        <div className="grid gap-8 md:grid-cols-2">
                            {values.map((value, index) => {
                                const Icon = value.icon;
                                return (
                                    <div
                                        key={index}
                                        className="rounded-lg border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-8 transition-shadow hover:shadow-lg"
                                    >
                                        <div className="mb-4 inline-flex rounded-lg bg-gradient-to-r from-blue-100 to-cyan-100 p-3">
                                            <Icon className="h-6 w-6 text-blue-600" />
                                        </div>
                                        <h3 className="mb-2 text-xl font-bold text-gray-900">
                                            {value.title}
                                        </h3>
                                        <p className="text-gray-600">
                                            {value.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-5xl text-center">
                        <h2 className="mb-8 text-3xl font-bold text-gray-900">
                            هل تريد التعاون معنا؟
                        </h2>
                        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                            <Link
                                href="/contact"
                                className="inline-flex justify-center rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-3.5 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
                            >
                                تواصل معنا
                            </Link>
                            <Link
                                href="/services"
                                className="inline-flex justify-center rounded-lg border-2 border-blue-600 px-8 py-3.5 font-semibold text-blue-600 transition-colors hover:bg-blue-50"
                            >
                                اعرف خدماتنا
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </GlassCleaningLayout>
    );
}
