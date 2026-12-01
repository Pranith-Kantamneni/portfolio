import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import { Aurora } from "./components/Aurora";
import { SectionTransitionProvider } from "./components/SectionTransition";
import Hero from "./components/Hero";
import { Chapter, BlockHeader } from "./components/Chapter";
import { JourneyRail } from "./components/JourneyRail";
import { CursorGlow } from "./components/CursorGlow";
import { Marquee } from "./components/Marquee";
import { ScrollTop } from "./components/ScrollTop";
import { useCardSpotlight } from "./hooks/useCardSpotlight";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import WhatIBuild from "./components/WhatIBuild";
import DevelopmentApproach from "./components/DevelopmentApproach";
import Footer from "./components/Footer";

const ticker = [
  "Machine learning",
  "Backend systems",
  "RAG pipelines",
  "Vector search",
  "FastAPI",
  "PostgreSQL",
  "Python",
];

function App() {
  useCardSpotlight();

  return (
    <MotionConfig reducedMotion="user">
      <SectionTransitionProvider>
        <Aurora />

        <div className="relative z-10">
          <CursorGlow />
          <Navbar />
          <JourneyRail />

          <main>
            {/* 01 — Arrival */}
            <Hero />

            <Marquee items={ticker} />

            {/* 02 — Origins */}
            <Chapter
              id="origins"
              number="02"
              label="Origins"
              title={
                <>
                  The ground it was{" "}
                  <span className="text-outline-copper">built on</span>.
                </>
              }
              intro="Before the systems came the fundamentals: a computer science degree with a focus on AI/ML, a foundation in mathematics, and the habit of asking how things work underneath."
              tone="tan"
            >
              <div>
                <BlockHeader label="The person" title="Curiosity, then craft." />
                <About />
              </div>

              <div>
                <BlockHeader label="The foundation" title="Formal grounding." />
                <Education />
              </div>
            </Chapter>

            {/* 03 — Craft */}
            <Chapter
              id="craft"
              number="03"
              label="Craft"
              title={
                <>
                  How I think about <span className="text-accent">building</span>.
                </>
              }
              intro="The toolkit is only half the story. The other half is method — understand the problem, design the shape of the system, then earn every millisecond."
              tone="copper"
            >
              <div>
                <BlockHeader
                  label="The toolkit"
                  title="Languages, systems, and tools."
                  description="The stack I reach for when turning an idea into something that runs reliably."
                />
                <Skills />
              </div>

              <div>
                <BlockHeader
                  label="The method"
                  title="Five steps, every time."
                  description="A repeatable path from a vague requirement to a deployment that holds up."
                />
                <DevelopmentApproach />
              </div>
            </Chapter>

            {/* 04 — Work */}
            <Chapter
              id="work"
              number="04"
              label="Work"
              title={
                <>
                  What I have <span className="text-outline">shipped</span>.
                </>
              }
              intro="From a healthcare ML internship to production-minded backend and retrieval systems — this is where the ideas become software."
              tone="pink"
            >
              <div>
                <BlockHeader
                  label="The first industry chapter"
                  title="VitaData — Machine Learning Intern."
                />
                <Experience />
              </div>

              <div>
                <BlockHeader
                  label="Selected work"
                  title="Three systems, end to end."
                  description="Each built around a real problem, with the data flow and trade-offs thought through."
                />
                <Projects />
              </div>
            </Chapter>

            {/* 05 — Proof */}
            <Chapter
              id="proof"
              number="05"
              label="Proof"
              title={
                <>
                  The moments that{" "}
                  <span className="text-accent">raised the bar</span>.
                </>
              }
              intro="Recognition is never the goal, but it is a useful marker of how far the work has travelled — and of the standards worth keeping."
              tone="blush"
            >
              <Achievements />
            </Chapter>

            {/* 06 — Horizon */}
            <Chapter
              id="horizon"
              number="06"
              label="Horizon"
              title={
                <>
                  Where this goes <span className="text-accent">next</span>.
                </>
              }
              intro="The direction is deliberate: intelligent systems that are genuinely useful, maintainable by the people who inherit them, and built to scale."
              tone="tan"
            >
              <div>
                <BlockHeader
                  label="The direction"
                  title="Three things I want to keep building."
                />
                <WhatIBuild />
              </div>
            </Chapter>

            <Marquee items={ticker} />
          </main>

          <Footer />
          <ScrollTop />
        </div>
      </SectionTransitionProvider>
    </MotionConfig>
  );
}

export default App;
