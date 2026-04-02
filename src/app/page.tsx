import About from "./about/page";
import Contact from "./contact/page";
import Hero from "./hero/page";
import Projects from "./projects/page";
import Services from "./service/page";

export default function Home() {
    return (
        <main className="bg-black">
            <Hero />
            <Services />
            <Projects />
            <About />
            <Contact />
        </main>
    );
}
