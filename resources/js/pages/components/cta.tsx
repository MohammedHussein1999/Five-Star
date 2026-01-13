import { Button } from '@/components/ui/button';

export default function CTA() {
    return (
        <section className="bg-sky-600 py-16 text-center text-white">
            <h2 className="mb-4 text-3xl font-bold">
                واجهتك الزجاجية تستحق الأفضل
            </h2>
            <p className="mb-6">تواصل معنا الآن واحصل على معاينة مجانية</p>

            <Button variant="secondary">تواصل معنا</Button>
        </section>
    );
}
