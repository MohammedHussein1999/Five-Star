import GlassCleaningLayout from '@/layouts/glass-cleaning-layout';
import { Head } from '@inertiajs/react';
import { Download, Heart, Play, Share2, X } from 'lucide-react';
import { useState } from 'react';

export default function Gallery() {
    const [selectedItem, setSelectedItem] = useState<number | null>(null);
    const [selectedCategory, setSelectedCategory] = useState('جميع الفئات');
    const [likedItems, setLikedItems] = useState<number[]>([]);

    const galleryItems = [
        {
            id: 1,
            title: 'تنظيف برج تجاري - البرج الشرقي',
            category: 'أبراج سكنية',
            description: 'تنظيف واجهة زجاجية لبرج تجاري حديث ارتفاع 45 طابق',
            type: 'before-after',
            icon: '🏢',
            rating: 5,
            duration: '3 أيام',
            area: '8000 متر مربع',
        },
        {
            id: 2,
            title: 'مركز تسوق دبي - الواجهة الرئيسية',
            category: 'مراكز تسوق',
            description: 'تنظيف شامل لواجهات مركز تسوق كبير بمساحة 15000 متر',
            type: 'video',
            icon: '🛍️',
            rating: 5,
            duration: '5 أيام',
            area: '15000 متر مربع',
        },
        {
            id: 3,
            title: 'مقر شركة عالمية - صيانة دورية',
            category: 'مباني تجارية',
            description: 'صيانة دورية شهرية لمقر شركة عملاقة متعددة الطوابق',
            type: 'before-after',
            icon: '🏛️',
            rating: 5,
            duration: 'شهري',
            area: '5000 متر مربع',
        },
        {
            id: 4,
            title: 'فندق فاخر - جناح الملكي',
            category: 'الفنادق',
            description: 'تنظيف واجهات فندق 5 نجوم بمعايير دولية عالية',
            type: 'before-after',
            icon: '🏨',
            rating: 5,
            duration: '2 يوم',
            area: '3000 متر مربع',
        },
        {
            id: 5,
            title: 'مستشفى حديث - تنظيف معقم',
            category: 'المستشفيات',
            description: 'تنظيف معقم ومتخصص لواجهات مستشفى حديثة',
            type: 'video',
            icon: '🏥',
            rating: 5,
            duration: '2 يوم',
            area: '4000 متر مربع',
        },
        {
            id: 6,
            title: 'جامعة عريقة - المباني الرئيسية',
            category: 'المؤسسات التعليمية',
            description: 'صيانة دورية شاملة لمباني الجامعة التاريخية',
            type: 'before-after',
            icon: '🎓',
            rating: 5,
            duration: '1 أسبوع',
            area: '20000 متر مربع',
        },
        {
            id: 7,
            title: 'مكتب حكومي - الواجهة الأمامية',
            category: 'مباني حكومية',
            description: 'تنظيف خاص بمبنى حكومي بمعايير أمنية عالية',
            type: 'before-after',
            icon: '🏢',
            rating: 5,
            duration: '3 أيام',
            area: '6000 متر مربع',
        },
        {
            id: 8,
            title: 'مجمع سكني فخم - الواجهة الزجاجية',
            category: 'مجمعات سكنية',
            description: 'تنظيف دوري لمجمع سكني حديث مع واجهات زجاجية متقدمة',
            type: 'video',
            icon: '🏗️',
            rating: 5,
            duration: 'شهري',
            area: '12000 متر مربع',
        },
        {
            id: 9,
            title: 'برج مكاتب - تنظيف الأرضيات العليا',
            category: 'أبراج سكنية',
            description: 'تنظيف متخصص للأرضيات العليا بمعدات آمنة حديثة',
            type: 'before-after',
            icon: '📍',
            rating: 5,
            duration: '4 أيام',
            area: '7500 متر مربع',
        },
    ];

    const categories = [
        'جميع الفئات',
        'أبراج سكنية',
        'مراكز تسوق',
        'مباني تجارية',
        'الفنادق',
        'المستشفيات',
        'المؤسسات التعليمية',
        'مباني حكومية',
        'مجمعات سكنية',
    ];

    const filtered =
        selectedCategory === 'جميع الفئات'
            ? galleryItems
            : galleryItems.filter((item) => item.category === selectedCategory);

    const toggleLike = (id: number) => {
        setLikedItems((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
        );
    };

    return (
        <GlassCleaningLayout>
            <Head title="معرض أعمالنا - Five Star" />

            <div dir="rtl" className="min-h-screen bg-slate-50">
                {/* Hero Section */}
                <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-24 sm:px-6 lg:px-8">
                    <div className="relative mx-auto max-w-5xl text-center">
                        <h1 className="mb-6 text-5xl font-black text-white sm:text-6xl">
                            معرض أعمالنا
                        </h1>
                        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-blue-100 sm:text-xl">
                            شاهد مئات المشاريع الناجحة التي قمنا بها والتي أرضت
                            عملاءنا
                        </p>
                    </div>
                </section>

                {/* Categories Filter */}
                <section className="sticky top-20 z-40 border-b border-gray-200 bg-white px-4 py-6 shadow-sm sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <p className="mb-4 text-sm font-semibold text-gray-600">
                            تصفية حسب النوع:
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() =>
                                        setSelectedCategory(category)
                                    }
                                    className={`rounded-full px-4 py-2 font-semibold transition-all duration-200 ${
                                        selectedCategory === category
                                            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Gallery Grid */}
                <section className="px-4 py-12 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-8 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {selectedCategory === 'جميع الفئات'
                                    ? `جميع المشاريع (${filtered.length})`
                                    : `${selectedCategory} (${filtered.length})`}
                            </h2>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {filtered.map((item) => (
                                <div
                                    key={item.id}
                                    className="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                                    onClick={() => setSelectedItem(item.id)}
                                >
                                    {/* Image Container */}
                                    <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50">
                                        <div className="text-7xl transition-transform duration-300 group-hover:scale-110">
                                            {item.icon}
                                        </div>

                                        {/* Overlay */}
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/40">
                                            {item.type === 'video' && (
                                                <div className="scale-0 transition-transform duration-300 group-hover:scale-100">
                                                    <Play className="h-12 w-12 text-white" />
                                                </div>
                                            )}
                                            {item.type === 'before-after' && (
                                                <div className="scale-0 transition-transform duration-300 group-hover:scale-100">
                                                    <div className="flex items-center gap-2 rounded-lg bg-white/90 px-3 py-1 text-sm font-semibold text-gray-900">
                                                        <span>قبل / بعد</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Type Badge */}
                                        <div className="absolute top-3 right-3">
                                            <span
                                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white ${
                                                    item.type === 'video'
                                                        ? 'bg-red-600'
                                                        : 'bg-green-600'
                                                }`}
                                            >
                                                {item.type === 'video'
                                                    ? '🎬 فيديو'
                                                    : '📸 صورة'}
                                            </span>
                                        </div>

                                        {/* Like Button */}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleLike(item.id);
                                            }}
                                            className="absolute top-3 left-3 rounded-full bg-white/90 p-2 transition-colors hover:bg-white"
                                        >
                                            <Heart
                                                className={`h-5 w-5 transition-colors ${
                                                    likedItems.includes(item.id)
                                                        ? 'fill-red-600 text-red-600'
                                                        : 'text-gray-400'
                                                }`}
                                            />
                                        </button>
                                    </div>

                                    {/* Content */}
                                    <div className="p-4">
                                        <h3 className="mb-1 font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                                            {item.title}
                                        </h3>
                                        <p className="mb-3 line-clamp-2 text-sm text-gray-600">
                                            {item.description}
                                        </p>

                                        {/* Stats */}
                                        <div className="mb-4 space-y-1 border-t border-gray-100 pt-3 text-xs text-gray-600">
                                            <div className="flex justify-between">
                                                <span>المساحة:</span>
                                                <span className="font-semibold text-gray-900">
                                                    {item.area}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>المدة:</span>
                                                <span className="font-semibold text-gray-900">
                                                    {item.duration}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span>التقييم:</span>
                                                <span className="text-yellow-500">
                                                    {'⭐'.repeat(item.rating)}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Category Tag */}
                                        <div className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                            {item.category}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Modal */}
                {selectedItem !== null && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                        onClick={() => setSelectedItem(null)}
                    >
                        <div
                            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden overflow-y-auto rounded-2xl bg-white shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedItem(null)}
                                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-colors hover:bg-gray-100"
                            >
                                <X className="h-6 w-6 text-gray-900" />
                            </button>

                            {/* Image */}
                            <div className="flex h-96 w-full items-center justify-center bg-gradient-to-br from-blue-100 to-cyan-100">
                                <div className="text-center">
                                    <div className="mb-4 text-9xl">
                                        {
                                            galleryItems.find(
                                                (item) =>
                                                    item.id === selectedItem,
                                            )?.icon
                                        }
                                    </div>
                                    <p className="text-lg font-semibold text-gray-600">
                                        {galleryItems.find(
                                            (item) => item.id === selectedItem,
                                        )?.type === 'video'
                                            ? '🎬 محتوى فيديو'
                                            : '📸 صورة قبل وبعد'}
                                    </p>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8">
                                <h2 className="mb-2 text-3xl font-bold text-gray-900">
                                    {
                                        galleryItems.find(
                                            (item) => item.id === selectedItem,
                                        )?.title
                                    }
                                </h2>

                                <div className="mb-6 flex items-center gap-2">
                                    <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">
                                        {
                                            galleryItems.find(
                                                (item) =>
                                                    item.id === selectedItem,
                                            )?.category
                                        }
                                    </span>
                                    <span className="text-yellow-500">
                                        {'⭐'.repeat(
                                            galleryItems.find(
                                                (item) =>
                                                    item.id === selectedItem,
                                            )?.rating || 0,
                                        )}
                                    </span>
                                </div>

                                <p className="mb-6 text-lg leading-relaxed text-gray-600">
                                    {
                                        galleryItems.find(
                                            (item) => item.id === selectedItem,
                                        )?.description
                                    }
                                </p>

                                {/* Details Grid */}
                                <div className="mb-8 grid gap-4 rounded-lg bg-gray-50 p-6 sm:grid-cols-3">
                                    <div>
                                        <p className="text-sm font-semibold text-gray-600">
                                            المساحة
                                        </p>
                                        <p className="text-xl font-bold text-gray-900">
                                            {
                                                galleryItems.find(
                                                    (item) =>
                                                        item.id ===
                                                        selectedItem,
                                                )?.area
                                            }
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-600">
                                            المدة
                                        </p>
                                        <p className="text-xl font-bold text-gray-900">
                                            {
                                                galleryItems.find(
                                                    (item) =>
                                                        item.id ===
                                                        selectedItem,
                                                )?.duration
                                            }
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-600">
                                            النوع
                                        </p>
                                        <p className="text-xl font-bold text-gray-900">
                                            {galleryItems.find(
                                                (item) =>
                                                    item.id === selectedItem,
                                            )?.type === 'video'
                                                ? 'فيديو'
                                                : 'صورة'}
                                        </p>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3 border-t border-gray-200 pt-6">
                                    <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700">
                                        <Download className="h-5 w-5" />
                                        تحميل
                                    </button>
                                    <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border-2 border-blue-600 px-6 py-3 font-semibold text-blue-600 transition-colors hover:bg-blue-50">
                                        <Share2 className="h-5 w-5" />
                                        مشاركة
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Stats Section */}
                <section className="bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-16 text-white sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="grid gap-8 text-center md:grid-cols-4">
                            <div>
                                <div className="text-4xl font-black">500+</div>
                                <p className="mt-2 text-blue-100">
                                    مشروع مكتمل
                                </p>
                            </div>
                            <div>
                                <div className="text-4xl font-black">
                                    {filtered.length}
                                </div>
                                <p className="mt-2 text-blue-100">
                                    مشروع معروض
                                </p>
                            </div>
                            <div>
                                <div className="text-4xl font-black">15</div>
                                <p className="mt-2 text-blue-100">سنة خبرة</p>
                            </div>
                            <div>
                                <div className="text-4xl font-black">98%</div>
                                <p className="mt-2 text-blue-100">
                                    رضا العملاء
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </GlassCleaningLayout>
    );
}
