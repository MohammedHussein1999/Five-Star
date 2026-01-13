import GlassCleaningLayout from '@/layouts/glass-cleaning-layout';
import { Head, Link } from '@inertiajs/react';
import { Check, Star } from 'lucide-react';

export default function Pricing() {
    const plans = [
        {
            name: 'أساسي',
            price: '299',
            description: 'مناسب للمباني الصغيرة',
            popular: false,
            features: [
                { text: 'تنظيف شهري', included: true },
                { text: 'حتى 500 متر مربع', included: true },
                { text: 'فريق متخصص', included: true },
                { text: 'ضمان النتائج', included: true },
                { text: 'دعم 24/7', included: false },
                { text: 'عقد مرن', included: false },
            ],
            color: 'from-blue-500 to-cyan-500',
        },
        {
            name: 'احترافي',
            price: '599',
            description: 'الأكثر طلباً',
            popular: true,
            features: [
                { text: 'تنظيف نصف شهري', included: true },
                { text: 'حتى 1500 متر مربع', included: true },
                { text: 'فريق متخصص', included: true },
                { text: 'ضمان النتائج', included: true },
                { text: 'دعم 24/7', included: true },
                { text: 'عقد مرن', included: true },
            ],
            color: 'from-indigo-500 to-purple-500',
        },
        {
            name: 'متقدم',
            price: '999',
            description: 'للمباني الكبرى',
            popular: false,
            features: [
                { text: 'تنظيف أسبوعي', included: true },
                { text: 'حتى 5000 متر مربع', included: true },
                { text: 'فريق متخصص متعدد', included: true },
                { text: 'ضمان النتائج 100%', included: true },
                { text: 'دعم 24/7', included: true },
                { text: 'عقد مخصص', included: true },
            ],
            color: 'from-amber-500 to-orange-500',
        },
    ];

    const additionalServices = [
        {
            name: 'تنظيف عالي المرتفعات',
            price: '150',
            description: 'للواجهات العالية والخطيرة',
        },
        {
            name: 'تلميع وتجفيف متقدم',
            price: '100',
            description: 'للحصول على لمعان احترافي',
        },
        {
            name: 'تنظيف الألومنيوم',
            price: '120',
            description: 'تنظيف متخصص للإطارات المعدنية',
        },
        {
            name: 'معالجة الحماية',
            price: '80',
            description: 'طبقة حماية ضد الأوساخ',
        },
    ];

    return (
        <GlassCleaningLayout>
            <Head title="التسعير - Five Star" />

            <div dir="rtl" className="min-h-screen bg-slate-50">
                {/* Hero Section */}
                <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-400/30 to-cyan-300/20 blur-3xl"></div>
                        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-400/30 to-blue-300/20 blur-3xl"></div>
                    </div>

                    <div className="relative mx-auto max-w-5xl text-center">
                        <h1 className="mb-6 bg-gradient-to-b from-gray-950 to-gray-700 bg-clip-text text-5xl font-black text-transparent sm:text-6xl">
                            خطط التسعير
                        </h1>

                        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
                            اختر الخطة المناسبة لاحتياجاتك. جميع الخطط تتضمن
                            ضمان رضا العملاء
                        </p>
                    </div>
                </section>

                {/* Pricing Plans */}
                <section className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="grid gap-8 md:grid-cols-3">
                            {plans.map((plan, index) => (
                                <div
                                    key={index}
                                    className={`relative rounded-2xl border transition-all duration-300 ${
                                        plan.popular
                                            ? 'border-blue-400 ring-2 ring-blue-400 md:scale-105'
                                            : 'border-gray-200'
                                    } bg-white p-8 shadow-lg hover:shadow-2xl`}
                                >
                                    {plan.popular && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                            <div className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-lg">
                                                <Star className="h-4 w-4" />
                                                الخطة المشهورة
                                            </div>
                                        </div>
                                    )}

                                    <h3
                                        className={`mb-2 text-2xl font-bold ${
                                            plan.popular
                                                ? 'text-blue-600'
                                                : 'text-gray-900'
                                        }`}
                                    >
                                        {plan.name}
                                    </h3>

                                    <p className="mb-6 text-gray-600">
                                        {plan.description}
                                    </p>

                                    <div className="mb-8 flex items-baseline gap-1">
                                        <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-4xl font-black text-transparent">
                                            {plan.price}
                                        </span>
                                        <span className="text-gray-600">
                                            ﷼ / شهر
                                        </span>
                                    </div>

                                    <button
                                        className={`mb-8 w-full rounded-lg py-3 font-semibold transition-all duration-200 ${
                                            plan.popular
                                                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:-translate-y-1 hover:shadow-xl'
                                                : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
                                        }`}
                                    >
                                        ابدأ الآن
                                    </button>

                                    <div className="space-y-4 border-t border-gray-200 pt-8">
                                        {plan.features.map((feature, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-start gap-3"
                                            >
                                                <Check
                                                    className={`mt-1 h-5 w-5 flex-shrink-0 ${
                                                        feature.included
                                                            ? 'text-green-500'
                                                            : 'text-gray-300'
                                                    }`}
                                                />
                                                <span
                                                    className={
                                                        feature.included
                                                            ? 'text-gray-700'
                                                            : 'text-gray-400 line-through'
                                                    }
                                                >
                                                    {feature.text}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Additional Services */}
                <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
                            خدمات إضافية
                        </h2>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {additionalServices.map((service, index) => (
                                <div
                                    key={index}
                                    className="rounded-lg border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-6 transition-shadow hover:shadow-lg"
                                >
                                    <div className="mb-3 flex items-start justify-between">
                                        <div className="flex-1">
                                            <h3 className="font-bold text-gray-900">
                                                {service.name}
                                            </h3>
                                            <p className="text-sm text-gray-600">
                                                {service.description}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-2xl font-bold text-transparent">
                                        {service.price} ﷼
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl">
                        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
                            أسئلة شائعة
                        </h2>

                        <div className="space-y-6">
                            {[
                                {
                                    q: 'هل يمكن تخصيص الخطة حسب احتياجاتي؟',
                                    a: 'نعم، جميع خططنا مرنة ويمكن تخصيصها حسب احتياجات عملك الخاصة.',
                                },
                                {
                                    q: 'هل هناك فترة تجريبية؟',
                                    a: 'نعم، نقدم تنظيف تجريبي مجاني لتقييم خدماتنا.',
                                },
                                {
                                    q: 'ما هو الحد الأدنى للعقد؟',
                                    a: 'الحد الأدنى هو شهر واحد مع إمكانية الإلغاء في أي وقت.',
                                },
                                {
                                    q: 'هل يتم الدفع شهرياً؟',
                                    a: 'نعم، الدفع شهري مقدماً مع توفير خصومات للعقود السنوية.',
                                },
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="rounded-lg border border-gray-200 bg-white p-6"
                                >
                                    <h3 className="mb-2 font-bold text-gray-900">
                                        {item.q}
                                    </h3>
                                    <p className="text-gray-600">{item.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <h2 className="mb-6 text-3xl font-bold text-white">
                            جاهز للبدء؟
                        </h2>
                        <p className="mb-8 text-lg text-blue-100">
                            تواصل معنا اليوم واحصل على عرض خاص أول مشروع
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex rounded-lg bg-white px-8 py-3.5 font-semibold text-blue-600 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
                        >
                            احصل على عرض مخصص
                        </Link>
                    </div>
                </section>
            </div>
        </GlassCleaningLayout>
    );
}
