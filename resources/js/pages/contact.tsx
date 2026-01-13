import GlassCleaningLayout from '@/layouts/glass-cleaning-layout';
import { Head } from '@inertiajs/react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // هنا يتم إرسال البيانات إلى الخادم
        console.log('تم إرسال:', formData);
        setSubmitted(true);
        setTimeout(() => {
            setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                message: '',
            });
            setSubmitted(false);
        }, 3000);
    };

    return (
        <GlassCleaningLayout>
            <Head title="اتصل بنا - تنظيف الوجهات الزجاجية" />

            <div dir="rtl" className="min-h-screen bg-white">
                {/* Header */}
                <section className="bg-gradient-to-r from-blue-600 to-blue-800 px-4 py-16 text-white sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl text-center">
                        <h1 className="mb-4 text-4xl font-bold">اتصل بنا</h1>
                        <p className="text-lg text-blue-100">
                            نحن هنا للإجابة على جميع استفساراتك
                        </p>
                    </div>
                </section>

                <div className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="grid gap-12 lg:grid-cols-2">
                            {/* Contact Info */}
                            <div>
                                <h2 className="mb-8 text-2xl font-bold text-gray-900">
                                    معلومات التواصل
                                </h2>

                                <div className="space-y-8">
                                    <div className="flex gap-4">
                                        <Phone className="h-6 w-6 flex-shrink-0 text-blue-600" />
                                        <div>
                                            <h3 className="font-semibold text-gray-900">
                                                الهاتف
                                            </h3>
                                            <p className="text-gray-600">
                                                +966 50 123 4567
                                            </p>
                                            <p className="text-gray-600">
                                                +966 50 765 4321
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <Mail className="h-6 w-6 flex-shrink-0 text-blue-600" />
                                        <div>
                                            <h3 className="font-semibold text-gray-900">
                                                البريد الإلكتروني
                                            </h3>
                                            <p className="text-gray-600">
                                                info@cleaningservices.com
                                            </p>
                                            <p className="text-gray-600">
                                                support@cleaningservices.com
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <MapPin className="h-6 w-6 flex-shrink-0 text-blue-600" />
                                        <div>
                                            <h3 className="font-semibold text-gray-900">
                                                العنوان
                                            </h3>
                                            <p className="text-gray-600">
                                                شارع النيل، حي الفيصلية
                                            </p>
                                            <p className="text-gray-600">
                                                الرياض، المملكة العربية السعودية
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <Clock className="h-6 w-6 flex-shrink-0 text-blue-600" />
                                        <div>
                                            <h3 className="font-semibold text-gray-900">
                                                ساعات العمل
                                            </h3>
                                            <p className="text-gray-600">
                                                السبت - الخميس: 8:00 - 18:00
                                            </p>
                                            <p className="text-gray-600">
                                                الجمعة: مغلق
                                            </p>
                                            <p className="mt-2 text-sm text-blue-600">
                                                خدمات الطوارئ: 24/7
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Media */}
                                <div className="mt-12">
                                    <h3 className="mb-4 font-semibold text-gray-900">
                                        تابعنا على وسائل التواصل
                                    </h3>
                                    <div className="flex gap-4">
                                        <a
                                            href="#"
                                            className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700"
                                        >
                                            f
                                        </a>
                                        <a
                                            href="#"
                                            className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-400 text-white hover:bg-blue-500"
                                        >
                                            𝕏
                                        </a>
                                        <a
                                            href="#"
                                            className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-600 text-white hover:bg-pink-700"
                                        >
                                            📷
                                        </a>
                                        <a
                                            href="#"
                                            className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700"
                                        >
                                            💬
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div>
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-6 rounded-lg bg-gray-50 p-8"
                                >
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        أرسل لنا رسالة
                                    </h2>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-900">
                                            الاسم
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    name: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-600 focus:outline-none"
                                            placeholder="اسمك الكامل"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-900">
                                            البريد الإلكتروني
                                        </label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    email: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-600 focus:outline-none"
                                            placeholder="بريدك الإلكتروني"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-900">
                                            رقم الهاتف
                                        </label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    phone: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-600 focus:outline-none"
                                            placeholder="+966 50 123 4567"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-900">
                                            اسم الشركة
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.company}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    company: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-600 focus:outline-none"
                                            placeholder="اسم شركتك"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-900">
                                            الرسالة
                                        </label>
                                        <textarea
                                            value={formData.message}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    message: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-600 focus:outline-none"
                                            rows={6}
                                            placeholder="اكتب رسالتك هنا..."
                                            required
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={submitted}
                                        className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-green-600"
                                    >
                                        {submitted
                                            ? '✓ تم الإرسال بنجاح'
                                            : 'إرسال الرسالة'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map Section */}
                <section className="bg-gray-100 px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
                            موقعنا
                        </h2>
                        <div
                            className="overflow-hidden rounded-lg shadow-lg"
                            style={{ height: '400px' }}
                        >
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.7839845743!2d46.6755!3d24.7741!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f195e3f3f3f3f%3A0x3f3f3f3f3f3f3f3f!2sRiyadh%2C%20Saudi%20Arabia!5e0!3m2!1sen!2ssa!4v1234567890"
                                allowFullScreen=""
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>
                </section>
            </div>
        </GlassCleaningLayout>
    );
}
