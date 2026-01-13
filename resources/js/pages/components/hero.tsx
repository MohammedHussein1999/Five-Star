import { Button } from '@/components/ui/button';

export default function Hero() {
    return (
        <section className="bg-[#67CCCE] py-28 text-white">
            <div className="container mx-auto px-4 text-center">
                <h1 className="mb-6 text-5xl font-bold">Five Star</h1>

                <p className="mx-auto mb-8 max-w-2xl text-lg">
                    شركة تنظيف واجهات زجاجية للمباني والشركات باستخدام أحدث
                    المعدات ومعايير أمان عالية
                </p>

                <div className="flex justify-center gap-4">
                    <Button className="bg-white text-[#67CCCE] hover:bg-gray-100">
                        احجز الآن
                    </Button>

                    <Button className="border border-white text-white hover:bg-white hover:text-[#67CCCE]">
                        خدماتنا
                    </Button>
                </div>
            </div>
        </section>
    );
}
