import CTA from './components/cta';
import Hero from './components/hero';
import Services from './components/Services';
import WhyUs from './components/whyUs';
import Gallery from './gallery';
// import AppLayout from '@/layouts/AppLayout';

export default function Home() {
    return (
        <>
            {/* <AppLayout> */}
            <Hero />
            <Services />
            <Gallery />
            
            <WhyUs />
            <CTA />
            {/* </AppLayout> */}
        </>
    );
}
