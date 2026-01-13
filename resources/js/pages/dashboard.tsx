import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import {
    Calendar,
    CheckCircle,
    Clock,
    Download,
    Edit2,
    Eye,
    FileText,
    Plus,
    Star,
    Trash2,
    TrendingUp,
} from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'لوحة التحكم',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('offers');
    const [offers, setOffers] = useState([
        {
            id: 1,
            title: 'تنظيف برج سكني - الدور 30',
            client: 'شركة الهندسة المتقدمة',
            amount: '5,000',
            status: 'قيد التنفيذ',
            date: '2025-01-15',
            image: '🏢',
            description: 'تنظيف واجهة زجاجية لبرج سكني حديث',
        },
        {
            id: 2,
            title: 'صيانة دورية - مقر الشركة',
            client: 'أرامكو السعودية',
            amount: '8,500',
            status: 'مكتمل',
            date: '2025-01-10',
            image: '✨',
            description: 'صيانة شهرية للواجهات الزجاجية',
        },
        {
            id: 3,
            title: 'تنظيف مركز تسوق دبي',
            client: 'دبي مول',
            amount: '12,000',
            status: 'قريب',
            date: '2025-02-01',
            image: '🛍️',
            description: 'تنظيف شامل للواجهات الخارجية',
        },
    ]);

    const [gallery, setGallery] = useState([
        {
            id: 1,
            title: 'تنظيف برج تجاري',
            image: '📸 صورة 1',
            beforeAfter: true,
        },
        {
            id: 2,
            title: 'مركز تسوق دبي',
            image: '📸 صورة 2',
            beforeAfter: true,
        },
        {
            id: 3,
            title: 'مقر شركة عالمية',
            image: '📸 صورة 3',
            beforeAfter: false,
        },
    ]);

    const stats = [
        {
            label: 'إجمالي العروض',
            value: '3',
            icon: FileText,
            color: 'from-blue-500 to-cyan-500',
        },
        {
            label: 'قيد التنفيذ',
            value: '1',
            icon: Clock,
            color: 'from-amber-500 to-orange-500',
        },
        {
            label: 'مكتملة',
            value: '1',
            icon: CheckCircle,
            color: 'from-green-500 to-emerald-500',
        },
        {
            label: 'الإجمالي المتوقع',
            value: '25,500 ﷼',
            icon: TrendingUp,
            color: 'from-purple-500 to-pink-500',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="لوحة التحكم" />

            <div dir="rtl" className="space-y-8 p-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        مرحباً بك في لوحة التحكم
                    </h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        إدارة عروضك والصور والبيانات الخاصة بك
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={stat.label}
                                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            {stat.label}
                                        </p>
                                        <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                                            {stat.value}
                                        </p>
                                    </div>
                                    <div
                                        className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}
                                    >
                                        <Icon className="h-6 w-6 text-white" />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Tabs */}
                <div className="rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex border-b border-gray-200 dark:border-gray-700">
                        <button
                            onClick={() => setActiveTab('offers')}
                            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                                activeTab === 'offers'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                            }`}
                        >
                            العروض الخاصة بي
                        </button>
                        <button
                            onClick={() => setActiveTab('gallery')}
                            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                                activeTab === 'gallery'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                            }`}
                        >
                            الصور والفيديوهات
                        </button>
                    </div>

                    <div className="p-6">
                        {/* Offers Tab */}
                        {activeTab === 'offers' && (
                            <div className="space-y-4">
                                <div className="mb-6 flex items-center justify-between">
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                        عروضي
                                    </h2>
                                    <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700">
                                        <Plus className="h-4 w-4" />
                                        عرض جديد
                                    </button>
                                </div>

                                <div className="grid gap-4">
                                    {offers.map((offer) => (
                                        <div
                                            key={offer.id}
                                            className="rounded-lg border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 dark:border-gray-700 dark:from-gray-800 dark:to-gray-900"
                                        >
                                            <div className="flex gap-4">
                                                <div className="text-4xl">
                                                    {offer.image}
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="font-bold text-gray-900 dark:text-white">
                                                        {offer.title}
                                                    </h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                                        {offer.description}
                                                    </p>
                                                    <div className="mt-2 flex gap-4 text-sm">
                                                        <span className="text-gray-600 dark:text-gray-400">
                                                            العميل:{' '}
                                                            {offer.client}
                                                        </span>
                                                        <span className="text-gray-600 dark:text-gray-400">
                                                            <Calendar className="inline h-4 w-4" />{' '}
                                                            {offer.date}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                            offer.status ===
                                                            'مكتمل'
                                                                ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200'
                                                                : offer.status ===
                                                                    'قيد التنفيذ'
                                                                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-200'
                                                                  : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                                                        }`}
                                                    >
                                                        {offer.status}
                                                    </span>
                                                    <span className="font-bold text-blue-600 dark:text-blue-400">
                                                        {offer.amount} ﷼
                                                    </span>
                                                    <div className="flex gap-2">
                                                        <button className="rounded-lg bg-gray-200 p-2 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                                                            <Eye className="h-4 w-4" />
                                                        </button>
                                                        <button className="rounded-lg bg-blue-100 p-2 text-blue-600 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800">
                                                            <Edit2 className="h-4 w-4" />
                                                        </button>
                                                        <button className="rounded-lg bg-red-100 p-2 text-red-600 hover:bg-red-200 dark:bg-red-900 dark:text-red-300 dark:hover:bg-red-800">
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Gallery Tab */}
                        {activeTab === 'gallery' && (
                            <div className="space-y-4">
                                <div className="mb-6 flex items-center justify-between">
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                        الصور والفيديوهات
                                    </h2>
                                    <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700">
                                        <Plus className="h-4 w-4" />
                                        رفع ملف
                                    </button>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {gallery.map((item) => (
                                        <div
                                            key={item.id}
                                            className="group relative overflow-hidden rounded-lg border border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-700"
                                        >
                                            <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300 text-5xl dark:from-gray-600 dark:to-gray-700">
                                                {item.image}
                                            </div>
                                            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                                                <button className="rounded-lg bg-white p-3 text-gray-900 hover:bg-gray-100">
                                                    <Eye className="h-5 w-5" />
                                                </button>
                                                <button className="rounded-lg bg-white p-3 text-gray-900 hover:bg-gray-100">
                                                    <Download className="h-5 w-5" />
                                                </button>
                                                <button className="rounded-lg bg-red-600 p-3 text-white hover:bg-red-700">
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </div>
                                            <div className="absolute top-2 right-2">
                                                {item.beforeAfter && (
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-green-600 px-2 py-1 text-xs font-semibold text-white">
                                                        <Star className="h-3 w-3" />
                                                        قبل / بعد
                                                    </span>
                                                )}
                                            </div>
                                            <div className="border-t border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
                                                <p className="font-semibold text-gray-900 dark:text-white">
                                                    {item.title}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
