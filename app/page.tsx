import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Precision from "@/components/Precision";
import Story from "@/components/Story";
import Numbers from "@/components/Numbers";
import Marquee from "@/components/Marquee";
import Honours from "@/components/Honours";
import Journey from "@/components/Journey";
import Work from "@/components/Work";
import Questions from "@/components/Questions";
import Connect from "@/components/Connect";
import WhatsAppFab from "@/components/WhatsAppFab";
import Reveal from "@/components/Reveal";
import Cursor from "@/components/Cursor";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Loader />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Precision />
        <Story />
        <Numbers />
        <Marquee />
        <Honours />
        <Journey />
        <Work />
        <Questions />
        <Connect />
      </main>
      <Cursor />
      <WhatsAppFab />
      <Reveal />
    </>
  );
}
