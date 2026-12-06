import About from "@/components/About";
import Hero from "@/components/Hero";
import Loader from "@/components/Loader";
import Shell from "@/components/Shell";
import Works from "@/components/Works";

export default function Home() {
  return (
    <>
      <Loader />
      <Shell active="home">
        <main>
          <Hero />
          <About />
          <Works />
        </main>
      </Shell>
    </>
  );
}
