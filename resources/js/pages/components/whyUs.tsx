export default function WhyUs() {
    const points = [
        'فريق مدرّب ومعتمد',
        'معدات تسلق حديثة',
        'التزام كامل بالأمان',
        'أسعار تنافسية',
    ];

    return (
        <section className="bg-white py-20">
            <div className="container mx-auto px-4 text-center">
                <h2 className="mb-12 text-3xl font-bold">
                    لماذا تختار Five Star؟
                </h2>

                <div className="grid gap-6 md:grid-cols-4">
                    {points.map((p, i) => (
                        <div
                            key={i}
                            className="rounded-xl border p-6 transition hover:border-[#67CCCE]"
                        >
                            <p className="font-semibold">{p}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
