import GlassCleaningFooter from '@/components/glass-cleaning-footer';
import GlassCleaningHeader from '@/components/glass-cleaning-header';

interface LayoutProps {
    children: React.ReactNode;
}

export default function GlassCleaningLayout({ children }: LayoutProps) {
    return (
        <div className="flex min-h-screen flex-col">
            <GlassCleaningHeader />
            <main className="flex-1">{children}</main>
            <GlassCleaningFooter />
        </div>
    );
}
