import Hero from "./components/Hero";
import PromoBar from "./components/PromoBar";
import TabBar from "./components/TabBar";
import Services from "./components/Services";
import SecuritySection from "./components/SecuritySection";
import PaymentMethodsBar from "./components/PaymentMethodsBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <TabBar />
      <PromoBar />
      <Hero />
      <PaymentMethodsBar />
      <Services />
      <SecuritySection />
    </main>
  );
}
