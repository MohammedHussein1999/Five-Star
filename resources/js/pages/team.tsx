import GlassCleaningLayout from '@/layouts/glass-cleaning-layout';
import { Head } from '@inertiajs/react';
import { Award, Briefcase, Shield, Star } from 'lucide-react';

export default function Team() {
    const team = [
        {
            name: 'محمد السعيد',
            role: 'مدير التنفيذي',
            expertise: 'إدارة وتطوير',
            image: '🧑‍💼',
            experience: '15+ سنة',
        },
        {
            name: 'أحمد علي',
            role: 'مدير العمليات',
            expertise: 'تنفيذ وجودة',
            image: '👨‍🔧',
            experience: '12+ سنة',
        },
        {
            name: 'عبدالله محمود',
            role: 'مدير السلامة',
            expertise: 'معايير السلامة',
            image: '🧑‍🏫',
            experience: '10+ سنة',
        },
        {
            name: 'فريق التنظيف المتخصص',
            role: 'عمال متخصصون',
            expertise: 'تنفيذ احترافي',
            image: '👷',
            experience: '5-10 سنة',
        },
    ];

    const certifications = [
        {
            title: 'الشهادة الدولية للسلامة',
            description: 'ISO 45001',
            icon: Shield,
        },
        {
            title: 'شهادة الجودة',
            description: 'ISO 9001',
            icon: Award,
        },
        {
            title: 'الترخيص المهني',
            description: 'معتمد رسميا',
            icon: Briefcase,
        },
    ];

    return (
        <GlassCleaningLayout>
            <Head title="فريقنا - Five Star" />

            <div dir="rtl" className="min-h-screen bg-slate-50">
                {/* Hero Section */}
                <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-400/30 to-cyan-300/20 blur-3xl"></div>
                        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-400/30 to-blue-300/20 blur-3xl"></div>
                    </div>

                    <div className="relative mx-auto max-w-5xl text-center">
                        <h1 className="mb-6 bg-gradient-to-b from-gray-950 to-gray-700 bg-clip-text text-5xl font-black text-transparent sm:text-6xl">
                            فريقنا المتميز
                        </h1>

                        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
                            فريق متخصص ومدرب على أعلى المستويات العالمية لضمان
                            أفضل النتائج
                        </p>
                    </div>
                </section>

                {/* Team Members */}
                <section className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-5xl">
                        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
                            قادة الفريق
                        </h2>

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                            {team.map((member, index) => (
                                <div
                                    key={index}
                                    className="group rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
                                >
                                    <div className="mb-4 text-6xl">
                                        {member.image}
                                    </div>
                                    <h3 className="mb-1 text-xl font-bold text-gray-900">
                                        {member.name}
                                    </h3>
                                    <p className="mb-2 font-semibold text-blue-600">
                                        {member.role}
                                    </p>
                                    <p className="mb-3 text-sm text-gray-600">
                                        {member.expertise}
                                    </p>
                                    <div className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                                        <Star className="h-3 w-3" />
                                        {member.experience}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Training & Development */}
                <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-5xl">
                        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
                            التدريب والتطوير
                        </h2>

                        <div className="grid gap-8 md:grid-cols-3">
                            <div className="rounded-lg border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white p-8">
                                <div className="mb-4 text-4xl">📚</div>
                                <h3 className="mb-2 text-xl font-bold text-gray-900">
                                    برامج تدريب مستمرة
                                </h3>
                                <p className="text-gray-600">
                                    تحديث مستمر للمهارات والمعرفة حسب أحدث
                                    المعايير الدولية
                                </p>
                            </div>

                            <div className="rounded-lg border-2 border-cyan-200 bg-gradient-to-br from-cyan-50 to-white p-8">
                                <div className="mb-4 text-4xl">🏆</div>
                                <h3 className="mb-2 text-xl font-bold text-gray-900">
                                    معايير الجودة
                                </h3>
                                <p className="text-gray-600">
                                    التزام بأعلى معايير الجودة والسلامة في كل
                                    مهمة
                                </p>
                            </div>

                            <div className="rounded-lg border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-8">
                                <div className="mb-4 text-4xl">🎯</div>
                                <h3 className="mb-2 text-xl font-bold text-gray-900">
                                    التطور المهني
                                </h3>
                                <p className="text-gray-600">
                                    فرص تطور وتقدم مهني للموظفين المتميزين
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Certifications */}
                <section className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-5xl">
                        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
                            الشهادات والاعتماديات
                        </h2>

                        <div className="grid gap-8 md:grid-cols-3">
                            {certifications.map((cert, index) => {
                                const Icon = cert.icon;
                                return (
                                    <div
                                        key={index}
                                        className="rounded-lg border-2 border-gray-200 bg-white p-8 text-center transition-shadow hover:shadow-lg"
                                    >
                                        <div className="mb-4 inline-flex rounded-lg bg-gradient-to-r from-blue-100 to-cyan-100 p-4">
                                            <Icon className="h-8 w-8 text-blue-600" />
                                        </div>
                                        <h3 className="mb-2 text-lg font-bold text-gray-900">
                                            {cert.title}
                                        </h3>
                                        <p className="font-semibold text-blue-600">
                                            {cert.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </div>
        </GlassCleaningLayout>
    );
}
