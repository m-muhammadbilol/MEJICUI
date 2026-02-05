import { Button } from "@/components/ui/button";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { div } from "framer-motion/client";
import { BorderBeam } from "@/components/ui/border-beam";
import { Globe } from "@/components/ui/globe";
import { Meteors } from "@/components/ui/meteors";
import { AnimatedList } from "@/components/ui/animated-list";
import { Home, Search, Settings } from "lucide-react";
import { Highlighter } from "@/components/ui/highlighter";
import { Dock, DockIcon } from "@/components/ui/dock";
import { BlurFade } from "@/components/ui/blur-fade";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import FFooter from "./components/FFooter";
function App() {
  return (
    <div className="m-0 mr-auto ml-auto max-w-[1200px] pt-4">
      <Meteors />

      <Globe />
      <div className="flex flex-col items-start justify-end">
        <InteractiveHoverButton>
          Our Planet
          <BorderBeam
            size={40}
            initialOffset={20}
            className="from-transparent via-yellow-500 to-transparent"
            transition={{
              type: "spring",
              stiffness: 60,
              damping: 20,
            }}
          />
        </InteractiveHoverButton>
      </div>
      <div className="fixed bottom-5 right-5">
        <AnimatedThemeToggler />
      </div>
      <div className="fixed bottom-4 z-50 left-[45%] rigth-[30%]">
        <Dock>
          <DockIcon>
            <Home />
          </DockIcon>
          <DockIcon>
            <Settings />
          </DockIcon>
          <DockIcon>
            <Search />
          </DockIcon>
        </Dock>
      </div>

      <p>
        The{" "}
        <Highlighter action="underline" color="#FF9800">
          Magic UI Highlighter
        </Highlighter>{" "}
        makes important{" "}
        <Highlighter action="highlight" color="#87CEFA">
          text stand out
        </Highlighter>{" "}
        effortlessly.
      </p>

      <FFooter />
    </div>
  );
}

export default App;
