import React from "react";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Particles } from "@/components/ui/particles";
import { Lens } from "@/components/ui/lens";
("use client");
import { RippleButton } from "@/components/ui/ripple-button";
import { motion } from "motion/react";

import { Pointer } from "@/components/ui/pointer";

import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll-based-velocity";
export default function FFooter() {
  return (
    <div className="overflow-x-hidden pt-[600px]">
      <div className="relative h-full w-full overflow-hidden">
        <Particles color="#0fff" />
      </div>
      <Marquee>
        <span>Next.js</span>
        <span>React</span>
        <span>TypeScript</span>
        <span>Tailwind CSS</span>
        <span>Next.js</span>
        <span>React</span>
        <span>TypeScript</span>
        <span>Tailwind CSS</span>
        <span>Next.js</span>
        <span>React</span>
        <span>TypeScript</span>
        <span>Tailwind CSS</span>
        <span>Next.js</span>
        <span>React</span>
        <span>TypeScript</span>
        <span>Tailwind CSS</span>
        <span>Next.js</span>
        <span>React</span>
        <span>TypeScript</span>
        <span>Tailwind CSS</span>
        <span>Next.js</span>
        <span>React</span>
        <span>TypeScript</span>
        <span>Tailwind CSS</span>
      </Marquee>
      <div className="flex items-center overflow-hidden justify-center gap-40 pt-[100px]">
        <div>
          <h1 className="text-4xl font-bold">USER</h1>
          <NumberTicker
            value={74}
            className="text-8xl font-medium tracking-tighter whitespace-pre-wrap text-black dark:text-white"
          />
        </div>
        <div>
          <h1 className="text-4xl font-bold">Disliked</h1>
          <NumberTicker
            value={15}
            className="text-8xl font-medium tracking-tighter whitespace-pre-wrap text-black dark:text-white"
          />
        </div>
        <div>
          <h1 className="text-4xl font-bold">liked</h1>
          <NumberTicker
            value={59}
            className="text-8xl font-medium tracking-tighter whitespace-pre-wrap text-black dark:text-white"
          />
        </div>
      </div>

      <Lens>
        <img
          src="https://imgs.search.brave.com/1hVgZGtX8a1ZxT9BcVyq9eFrmJEevEpWlIXvwk8Aos0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTE4/MjcyNTA4L3Bob3Rv/L2xvbmVseS10cmVl/LWluLXR1c2Nhbnku/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PUNOUVBYS3hrS3Q0/eENfWjRxY0tkVXNT/bUxQZFUxLXRzVk5z/VzdLS1E5RFE9"
          alt="Lens Demo"
        />
      </Lens>

      <ScrollVelocityContainer className="text-4xl pt-4 font-bold md:text-7xl">
        <ScrollVelocityRow baseVelocity={20} direction={1}>
          <img
            className="h-[300px]"
            src="https://plus.unsplash.com/premium_photo-1720139288219-e20aa9c8895b?q=80&w=1810&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
          />
        </ScrollVelocityRow>
        <ScrollVelocityRow baseVelocity={20} direction={-1}>
          <img
            className="h-[300px]"
            src="https://images.unsplash.com/photo-1749738456487-2af715ab65ea?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
          />
          ,
        </ScrollVelocityRow>
      </ScrollVelocityContainer>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:grid-rows-2">
        <div className="border-border rounded-lg border p-4">
          <div className="relative flex h-40 flex-col items-center justify-center">
            <h3 className="text-xl font-semibold">Animated Pointer</h3>
            <p className="text-muted-foreground text-sm">Animated pointer</p>
          </div>
          <Pointer>
            <motion.div
              animate={{
                scale: [0.8, 1, 0.8],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}>
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-pink-600">
                <motion.path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill="currentColor"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </svg>
            </motion.div>
          </Pointer>
        </div>

        <div className="border-border rounded-lg border p-4">
          <div className="relative flex h-40 flex-col items-center justify-center">
            <h3 className="text-xl font-semibold">Colored Pointer</h3>
            <p className="text-muted-foreground text-sm">
              A custom pointer with different color
            </p>
          </div>
          <Pointer className="fill-blue-500" />
        </div>

        <div className="border-border rounded-lg border p-4">
          <div className="relative flex h-40 flex-col items-center justify-center">
            <h3 className="text-xl font-semibold">Custom Shape</h3>
            <p className="text-muted-foreground text-sm">
              A pointer with a custom SVG shape
            </p>
          </div>
          <Pointer>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" className="fill-purple-500" />
              <circle cx="12" cy="12" r="5" className="fill-white" />
            </svg>
          </Pointer>
        </div>

        <div className="border-border rounded-lg border p-4">
          <div className="relative flex h-40 flex-col items-center justify-center">
            <h3 className="text-xl font-semibold">Emoji Pointer</h3>
            <p className="text-muted-foreground text-sm">
              Using an emoji as a custom pointer
            </p>
          </div>
          <Pointer>
            <div className="text-2xl">👆</div>
          </Pointer>
        </div>
      </div>

      <RippleButton rippleColor="#ADD8E6">Like it</RippleButton>
    </div>
  );
}
