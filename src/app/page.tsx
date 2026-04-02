
// import Navbar from "./components/Navbar";
import SmoothScroll from "./components/SmoothScroll";
import Hero from "./hero/page";
import Projects from "./projects/page";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="bg-black">
        {/* <Navbar /> */}
        <Hero />
        
        {/* Animated Marquee Section */}
        <div className="py-20 border-y border-neutral-800 overflow-hidden whitespace-nowrap">
           <div className="flex animate-marquee text-8xl font-black uppercase text-neutral-800">
             &nbsp;Design • Develop • Deploy • Design • Develop • Deploy •
           </div>
        </div>

        <Projects />
        
        <section className="h-screen flex items-center justify-center">
            <h2 className="text-5xl text-white">Let's build something epic.</h2>
        </section>
      </main>
    </SmoothScroll>
  );
}