import { Hero } from "@/components/home/Hero";
import { WhatIsSocionics } from "@/components/home/WhatIsSocionics";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { TeamPreview } from "@/components/home/TeamPreview";
import { CoursesPreview } from "@/components/home/CoursesPreview";
import { ArticlesPreview } from "@/components/home/ArticlesPreview";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIsSocionics />
      <ServicesPreview />
      <TeamPreview />
      <CoursesPreview />
      <ArticlesPreview />
      <CtaBanner />
    </>
  );
}
