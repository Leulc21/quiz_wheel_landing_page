"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronRight,
  Flame,
  Menu,
  MoveUpRight,
  Play,
  Send,
  Sparkles,
  Star,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { useState } from "react";

const nav = [
  ["Home", "#home"],
  ["Features", "#features"],
  ["Courses", "#courses"],
  ["About", "#about"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
];
const faqs = [
  [
    "What is Quiz Wheel?",
    "Quiz Wheel is an interactive learning application that combines courses, lessons, quizzes, progress tracking, learning streaks, insights, and actual tests.",
  ],
  [
    "How do the courses work?",
    "Courses are divided into lessons. Learn a concept, then take a quiz to check your understanding and keep moving forward.",
  ],
  [
    "What is the learning heatmap?",
    "The heatmap shows your learning activity over time, helping you visualize how consistently you use Quiz Wheel.",
  ],
  [
    "Can I review my mistakes?",
    "Yes. After quizzes and tests, review incorrect answers and identify the topics that need more practice.",
  ],
  [
    "What is the actual test?",
    "The actual test is a larger assessment designed to measure your overall knowledge after learning and practicing the course material.",
  ],
];

function Logo() {
  return (
    <a
      href="#home"
      className="flex items-center gap-2 font-black tracking-tight"
    >
      <span className="grid size-9 place-items-center border-3 border-foreground bg-primary text-lg shadow-brutal-sm">
        Q
      </span>
      <span>
        quiz wheel<span className="text-accent">.</span>
      </span>
    </a>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b-3 border-foreground bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-bold md:flex">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="underline-offset-4 hover:text-accent hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button
            className="hidden bg-primary text-foreground md:inline-flex"
            nativeButton={false}
            render={
              <a href="#download">
                Start learning <ArrowRight data-icon="inline-end" />
              </a>
            }
          />
          <Sheet>
            <SheetTrigger
              className="md:hidden"
              render={
                <Button
                  size="icon"
                  variant="outline"
                  aria-label="Open navigation"
                >
                  <Menu />
                </Button>
              }
            />
            <SheetContent
              side="right"
              className="w-[min(88vw,360px)] border-l-3 border-foreground bg-primary p-6"
            >
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <div className="flex flex-col gap-6 pt-10 text-2xl font-black">
                {nav.map(([label, href]) => (
                  <a key={href} href={href}>
                    {label}
                  </a>
                ))}
                <a href="#download">
                  Download <MoveUpRight className="inline size-6" />
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function QuizPhone() {
  return (
    <div className="phone-wrap relative mx-auto w-[250px] md:w-[285px]">
      <div className="absolute -right-16 top-24 hidden border-3 border-foreground bg-secondary px-3 py-2 text-xs font-black shadow-brutal-sm rotate-6 sm:block">
        KEEP GOING!
      </div>
      <div className="phone">
        <div className="mx-auto mb-5 h-1 w-16 bg-foreground" />
        <div className="flex items-center justify-between">
          <span className="font-black">Good morning</span>
          <span className="grid size-8 place-items-center border-2 border-foreground bg-primary">
            <Star className="size-4 fill-current" />
          </span>
        </div>
        <div className="mt-6 border-3 border-foreground bg-primary p-4 shadow-brutal-sm">
          <p className="text-xs font-bold uppercase">Today&apos;s goal</p>
          <p className="mt-1 text-xl font-black">Learn something new.</p>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold">
            <span className="size-3 rounded-full bg-accent" /> 3 of 5 complete
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm font-black">Your progress</p>
          <span className="flex items-center gap-1 text-xs font-black">
            <Flame className="size-4 fill-current text-accent" /> 12 days
          </span>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1">
          {Array.from({ length: 28 }, (_, i) => (
            <span
              key={i}
              className={`aspect-square border border-foreground ${i % 7 === 0 || i % 5 === 0 ? "bg-accent" : i % 3 === 0 ? "bg-primary" : "bg-card"}`}
            />
          ))}
        </div>
        <p className="mt-6 text-sm font-black">Continue learning</p>
        <div className="mt-3 border-2 border-foreground bg-card p-3">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center border-2 border-foreground bg-secondary">
              <BookOpen className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-black">Introduction to CS</p>
              <p className="mt-1 text-[11px] font-bold">18 / 25 lessons</p>
            </div>
          </div>
          <div className="mt-3 h-2 border-2 border-foreground">
            <div className="h-full w-[72%] bg-secondary" />
          </div>
        </div>
        <Button className="mt-5 w-full bg-foreground text-background">
          Take a quiz <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="overflow-hidden border-b-3 border-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-[1.05fr_.95fr] md:py-24 lg:px-8">
        <div className="relative">
          <div className="absolute -left-8 -top-8 size-16 border-3 border-foreground bg-secondary shadow-brutal-sm rotate-12" />
          <Badge className="relative bg-tertiary text-foreground">
            Your interactive learning companion
          </Badge>
          <h1 className="relative mt-6 max-w-2xl text-balance text-5xl font-black leading-[.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
            Learn. Practice. <span className="bg-primary px-2">Master.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg font-semibold leading-relaxed">
            Learn through structured lessons, practice with quizzes, track your
            progress, and take real tests to see what you actually know.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="bg-primary"
              nativeButton={false}
              render={
                <a href="#download">
                  Start learning <ArrowDownRight data-icon="inline-end" />
                </a>
              }
            />
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={
                <a href="#features">
                  See how it works <ChevronRight data-icon="inline-end" />
                </a>
              }
            />
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm font-bold">
            <div className="flex -space-x-2">
              {["bg-secondary", "bg-tertiary", "bg-primary"].map((c) => (
                <span
                  key={c}
                  className={`size-8 rounded-full border-2 border-foreground ${c}`}
                />
              ))}
            </div>
            <span>Practice smarter. Learn better.</span>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -bottom-5 -left-8 size-20 border-3 border-foreground bg-tertiary shadow-brutal rotate-45" />
          <div className="absolute -right-4 top-4 size-14 border-3 border-foreground bg-secondary shadow-brutal-sm" />
          <QuizPhone />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  text,
  color,
}: {
  icon: typeof Zap;
  title: string;
  text: string;
  color: string;
}) {
  return (
    <Card className={`group bg-card ${color}`}>
      <CardHeader>
        <div className="mb-4 flex size-12 items-center justify-center border-3 border-foreground bg-background shadow-brutal-sm">
          <Icon className="size-6" />
        </div>
        <CardTitle className="text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="font-semibold leading-relaxed">{text}</p>
        <a
          href="#download"
          className="mt-5 inline-flex items-center gap-1 font-black underline underline-offset-4"
        >
          Explore <ArrowRight className="size-4" />
        </a>
      </CardContent>
    </Card>
  );
}

function Features() {
  const items = [
    [
      BookOpen,
      "Learn with lessons",
      "Follow structured courses broken into easy-to-understand lessons. Learn the concept first, then test what you learned.",
      "bg-primary",
    ],
    [
      Target,
      "Practice with quizzes",
      "Challenge yourself after each lesson, get instant feedback, and discover what you need to improve.",
      "bg-secondary",
    ],
    [
      BarChart3,
      "Track your progress",
      "Understand how you are improving with detailed insights, accuracy, completed lessons, and topic performance.",
      "bg-tertiary",
    ],
    [
      Flame,
      "Build your streak",
      "Stay consistent with daily learning goals. Keep your current streak alive and build a stronger learning habit.",
      "bg-card",
    ],
    [
      Sparkles,
      "Find weak areas",
      "Use your performance data to focus your learning where it matters most and practice smarter.",
      "bg-primary",
    ],
    [
      Trophy,
      "Test your knowledge",
      "When you are ready, take an actual test that combines questions from your course.",
      "bg-secondary",
    ],
  ] as const;
  return (
    <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-sm font-black uppercase">
            01 / Why Quiz Wheel?
          </p>
          <h2 className="mt-3 max-w-2xl text-4xl font-black tracking-tight md:text-6xl">
            Learning is more than answering questions.
          </h2>
        </div>
        <p className="max-w-sm font-semibold leading-relaxed">
          Lessons, quizzes, progress, insights, and tests in one simple learning
          experience.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map(([icon, title, text, color]) => (
          <FeatureCard
            key={title}
            icon={icon}
            title={title}
            text={text}
            color={color}
          />
        ))}
      </div>
    </section>
  );
}

function Dashboard() {
  return (
    <section id="about" className="border-y-3 border-foreground bg-tertiary">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        <div>
          <p className="font-mono text-sm font-black uppercase">
            02 / Your learning journey
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">
            See how far you&apos;ve come.
          </h2>
          <p className="mt-6 max-w-md text-lg font-semibold leading-relaxed">
            Your dashboard gives you a clear picture of your progress, from the
            questions you answer to the topics you know best.
          </p>
          <Button
            className="mt-7 w-fit bg-primary"
            nativeButton={false}
            render={
              <a href="#download">
                See your progress <ArrowRight data-icon="inline-end" />
              </a>
            }
          />
        </div>
        <Card className="bg-background">
          <CardHeader className="flex-row items-start justify-between">
            <div>
              <p className="text-sm font-bold uppercase">Your stats</p>
              <CardTitle className="mt-2 text-2xl">
                Keep the momentum going.
              </CardTitle>
            </div>
            <span className="grid size-11 place-items-center border-3 border-foreground bg-primary shadow-brutal-sm">
              <BarChart3 />
            </span>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["24", "Lessons"],
                ["356", "Questions"],
                ["87%", "Accuracy"],
                ["12", "Day streak"],
              ].map(([n, l]) => (
                <div key={l} className="border-2 border-foreground bg-card p-3">
                  <p className="text-2xl font-black">{n}</p>
                  <p className="mt-1 text-xs font-bold">{l}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm font-black">Learning heatmap</p>
              <p className="text-xs font-bold">Last 4 weeks</p>
            </div>
            <div className="mt-3 grid grid-cols-14 gap-1">
              {Array.from({ length: 56 }, (_, i) => (
                <span
                  key={i}
                  className={`aspect-square border border-foreground ${i % 9 === 0 ? "bg-accent" : i % 4 === 0 ? "bg-secondary" : i % 3 === 0 ? "bg-primary" : "bg-card"}`}
                />
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="border-2 border-foreground p-3">
                <p className="text-xs font-black uppercase">Strong areas</p>
                <p className="mt-2 font-black">
                  Maths <span className="float-right">94%</span>
                </p>
                <p className="mt-1 font-black">
                  Science <span className="float-right">91%</span>
                </p>
              </div>
              <div className="border-2 border-foreground p-3">
                <p className="text-xs font-black uppercase">Needs practice</p>
                <p className="mt-2 font-black">
                  Geography <span className="float-right">68%</span>
                </p>
                <p className="mt-1 font-black">
                  Biology <span className="float-right">64%</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Courses() {
  return (
    <section id="courses" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-mono text-sm font-black uppercase">
            03 / Learn at your pace
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">
            From course to confidence.
          </h2>
          <p className="mt-6 max-w-lg text-lg font-semibold leading-relaxed">
            Choose a course, learn the lesson, take the quiz, review your
            results, and keep your streak alive. A clear path from curious to
            capable.
          </p>
        </div>
        <Card className="bg-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge className="bg-background text-foreground">
                In progress
              </Badge>
              <span className="text-sm font-black">72%</span>
            </div>
            <CardTitle className="mt-5 text-3xl">
              Introduction to Computer Science
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-4 border-3 border-foreground bg-background">
              <div className="h-full w-[72%] bg-accent" />
            </div>
            <div className="mt-4 flex justify-between text-sm font-black">
              <span>18 / 25 lessons</span>
              <span>7 remaining</span>
            </div>
            <Button className="mt-7 bg-foreground text-background">
              Continue learning <ArrowRight data-icon="inline-end" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function DownloadCTA() {
  return (
    <section id="download" className="border-b-3 border-foreground bg-primary">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-mono text-sm font-black uppercase">
            04 / Take the next step
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">
            Your knowledge. Your journey.
          </h2>
          <p className="mt-4 max-w-xl text-lg font-semibold">
            Learn the lesson. Practice the questions. Track your progress. Test
            your knowledge.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button size="lg" className="bg-foreground text-background">
            <Play data-icon="inline-start" /> App Store
          </Button>
          <Button size="lg" variant="outline" className="bg-background">
            <Zap data-icon="inline-start" /> Google Play
          </Button>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 py-20 lg:px-8">
      <div className="text-center">
        <p className="font-mono text-sm font-black uppercase">05 / FAQ</p>
        <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">
          Questions, answered.
        </h2>
      </div>
      <Accordion multiple={false} className="mt-10">
        {faqs.map(([q, a], i) => (
          <AccordionItem
            key={q}
            value={`item-${i}`}
            className="border-b-3 border-foreground"
          >
            <AccordionTrigger className="text-left text-lg font-black hover:no-underline md:text-xl">
              {q}
            </AccordionTrigger>
            <AccordionContent className="max-w-2xl text-base font-semibold leading-relaxed">
              {a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="border-y-3 border-foreground bg-secondary">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        <div>
          <p className="font-mono text-sm font-black uppercase">
            06 / Say hello
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">
            Let&apos;s talk learning.
          </h2>
          <p className="mt-6 max-w-md text-lg font-semibold leading-relaxed">
            Have a question, bright idea, or just want to say hi? Our inbox is
            open.
          </p>
        </div>
        <Card className="bg-background">
          <CardContent className="pt-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="flex flex-col gap-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" required placeholder="Your name" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    required
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  required
                  placeholder="What's on your mind?"
                  rows={5}
                />
              </div>
              <Button type="submit" className="w-full bg-primary sm:w-fit">
                {sent ? (
                  <>
                    <Check data-icon="inline-start" /> Message sent
                  </>
                ) : (
                  <>
                    <Send data-icon="inline-start" /> Send message
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <Logo />
            <p className="mt-3 text-sm font-bold">
              Learn. Practice. Track. Master.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-sm font-bold">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#courses">Courses</a>
            <a href="#about">About</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <Separator className="bg-foreground" />
        <div className="flex flex-col justify-between gap-3 text-sm font-semibold text-muted-foreground md:flex-row">
          <span>© 2026 Quiz Wheel. All rights reserved.</span>
          <span>Learn today. Improve tomorrow.</span>
        </div>
      </div>
    </footer>
  );
}

export function MarketingSite() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Dashboard />
        <Courses />
        <DownloadCTA />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
