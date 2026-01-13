import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FaBroom, FaBuilding, FaTools } from 'react-icons/fa';

const services = [
    {
        title: 'تنظيف واجهات زجاجية',
        icon: <FaBuilding size={30} />,
        desc: 'تنظيف احترافي للمباني والشركات',
    },
    {
        title: 'تنظيف بعد التشطيب',
        icon: <FaBroom size={30} />,
        desc: 'إزالة الأتربة وبقايا التشطيبات',
    },
    {
        title: 'صيانة الزجاج',
        icon: <FaTools size={30} />,
        desc: 'حماية ولمعان يدوم طويلًا',
    },
];

export default function Services() {
    return (
        <section className="bg-white py-20">
            <div className="container mx-auto px-4">
                <h2 className="mb-12 text-center text-3xl font-bold">
                    خدماتنا
                </h2>

                <div className="grid gap-6 md:grid-cols-3">
                    {services.map((s, i) => (
                        <Card key={i} className="text-center">
                            <CardHeader>
                                <div className="mx-auto mb-4 text-sky-500">
                                    {s.icon}
                                </div>
                                <CardTitle>{s.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="text-gray-600">
                                {s.desc}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
