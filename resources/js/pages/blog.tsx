import GlassCleaningLayout from '@/layouts/glass-cleaning-layout';
import { Head } from '@inertiajs/react';
import { ArrowLeft, Calendar, User } from 'lucide-react';

export default function Blog() {
    const articles = [
        {
            id: 1,
            title: 'أفضل الممارسات في تنظيف الواجهات الزجاجية',
            excerpt:
                'تعرف على أفضل الطرق والممارسات الاحترافية لضمان نظافة واجهاتك الزجاجية بشكل دائم وآمن.',
            content:
                'تنظيف الواجهات الزجاجية يتطلب مهارة وخبرة كبيرة. في هذا المقال سنشارك معك أفضل الممارسات التي اتبعناها لسنوات في مجال التنظيف الاحترافي.',
            author: 'محمد السعيد',
            date: '2025-01-10',
            category: 'نصائح',
            image: '🪟',
        },
        {
            id: 2,
            title: 'أهمية الصيانة الدورية للمباني',
            excerpt:
                'الصيانة الدورية توفر لك المال والوقت. اعرف كيف تحافظ على مباني شركتك بحالة ممتازة.',
            content:
                'الصيانة الدورية ليست مجرد تنظيف، بل هي استثمار في حماية وحفظ قيمة مبانيك. من خلال برنامج صيانة منتظم، يمكنك تجنب الإصلاحات الكبيرة والمكلفة.',
            author: 'أحمد علي',
            date: '2025-01-08',
            category: 'صيانة',
            image: '🔧',
        },
        {
            id: 3,
            title: 'معايير السلامة الدولية في تنظيف الارتفاعات',
            excerpt:
                'السلامة أولاً! تعرف على المعايير الدولية التي نتبعها في تنظيف الواجهات العالية.',
            content:
                'عند تنظيف الواجهات العالية، يجب اتباع معايير سلامة صارمة. نستخدم أحدث المعدات والتقنيات الآمنة لضمان حماية فريقنا وممتلكاتك.',
            author: 'عبدالله محمود',
            date: '2025-01-05',
            category: 'السلامة',
            image: '⛑️',
        },
        {
            id: 4,
            title: 'تأثير النظافة على صورة شركتك',
            excerpt:
                'واجهة مبناك هي أول انطباع. اعرف كيف تؤثر النظافة على سمعة وصورة شركتك.',
            content:
                'يقول الخبراء أن النظافة والترتيب هما أول شيء يلاحظه الزوار. مبنى نظيف وذو واجهة براقة يعكس احترافية شركتك وجديتها.',
            author: 'سارة أحمد',
            date: '2025-01-03',
            category: 'أعمال',
            image: '✨',
        },
        {
            id: 5,
            title: 'تطور تقنيات التنظيف في 2025',
            excerpt:
                'استكشف أحدث التقنيات والابتكارات في مجال تنظيف المباني والواجهات الزجاجية.',
            content:
                'مع تطور التكنولوجيا، ظهرت تقنيات جديدة وفعالة في مجال التنظيف. نحن دائماً في طليعة الابتكارات لتقديم أفضل الخدمات لعملائنا.',
            author: 'محمد السعيد',
            date: '2025-01-01',
            category: 'تكنولوجيا',
            image: '🚀',
        },
        {
            id: 6,
            title: 'قصص نجاح عملائنا',
            excerpt:
                'اقرأ قصص النجاح من عملائنا الراضين والتحسينات التي شهدوها بعد التعاون معنا.',
            content:
                'نفخر بمئات قصص النجاح من عملائنا. من شركات صغيرة إلى مجمعات تجارية كبيرة، جميعهم استفادوا من خدماتنا الاحترافية.',
            author: 'فريق Five Star',
            date: '2024-12-28',
            category: 'قصص نجاح',
            image: '🏆',
        },
    ];

    const categories = [
        'الكل',
        'نصائح',
        'صيانة',
        'السلامة',
        'أعمال',
        'تكنولوجيا',
        'قصص نجاح',
    ];

    return (
        <GlassCleaningLayout>
            <Head title="المدونة - Five Star" />

            <div dir="rtl" className="min-h-screen bg-slate-50">
                {/* Hero Section */}
                <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-400/30 to-cyan-300/20 blur-3xl"></div>
                        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-400/30 to-blue-300/20 blur-3xl"></div>
                    </div>

                    <div className="relative mx-auto max-w-5xl text-center">
                        <h1 className="mb-6 bg-gradient-to-b from-gray-950 to-gray-700 bg-clip-text text-5xl font-black text-transparent sm:text-6xl">
                            مدونتنا
                        </h1>

                        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
                            نصائح واستراتيجيات احترافية لتحسين معايير النظافة
                            والصيانة
                        </p>
                    </div>
                </section>

                {/* Categories */}
                <section className="bg-white px-4 py-8 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-5xl">
                        <div className="flex flex-wrap justify-center gap-3">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className="rounded-full border-2 px-6 py-2 font-semibold transition-all duration-200 hover:-translate-y-1"
                                    style={{
                                        borderColor:
                                            category === 'الكل'
                                                ? '#2563eb'
                                                : '#e5e7eb',
                                        backgroundColor:
                                            category === 'الكل'
                                                ? '#2563eb'
                                                : 'transparent',
                                        color:
                                            category === 'الكل'
                                                ? 'white'
                                                : '#374151',
                                    }}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Articles Grid */}
                <section className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {articles.map((article) => (
                                <article
                                    key={article.id}
                                    className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
                                >
                                    {/* Image/Icon */}
                                    <div className="flex h-40 items-center justify-center border-b border-gray-200 bg-gradient-to-br from-blue-50 to-cyan-50 text-6xl">
                                        {article.image}
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <div className="mb-3 inline-block">
                                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                                {article.category}
                                            </span>
                                        </div>

                                        <h2 className="mb-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                                            {article.title}
                                        </h2>

                                        <p className="mb-4 text-sm text-gray-600">
                                            {article.excerpt}
                                        </p>

                                        {/* Meta Info */}
                                        <div className="mb-4 space-y-2 border-t border-gray-200 pt-4 text-xs text-gray-500">
                                            <div className="flex items-center gap-2">
                                                <User className="h-3 w-3" />
                                                <span>{article.author}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Calendar className="h-3 w-3" />
                                                <span>
                                                    {new Date(
                                                        article.date,
                                                    ).toLocaleDateString(
                                                        'ar-EG',
                                                    )}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Read More */}
                                        <button className="group/btn flex items-center gap-2 font-semibold text-blue-600 transition-colors hover:text-blue-700">
                                            اقرأ المزيد
                                            <ArrowLeft className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Newsletter Section */}
                <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <h2 className="mb-4 text-3xl font-bold text-gray-900">
                            اشترك في نشرتنا البريدية
                        </h2>
                        <p className="mb-8 text-gray-600">
                            تابع أحدث المقالات والنصائح الاحترافية مباشرة في
                            بريدك الإلكتروني
                        </p>
                        <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
                            <input
                                type="email"
                                placeholder="أدخل بريدك الإلكتروني"
                                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-600 focus:outline-none"
                            />
                            <button className="rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-3 font-semibold whitespace-nowrap text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
                                اشترك الآن
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </GlassCleaningLayout>
    );
}
