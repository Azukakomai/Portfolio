import Footer from "@/components/Footer";
import Journey from "@/components/Journey";
import WheelGlide from "@/components/WheelGlide";
import WorkSection from "@/components/WorkSection";

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#work">
        Skip introduction
      </a>
      <Journey />
      <WorkSection />
      <Footer />
      <WheelGlide />
    </>
  );
}
