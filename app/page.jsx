import PageBuilder from "@/components/PageBuilder";
import data from "@/data/data.json";
import React from 'react'

export const metadata = {
  title: "Dynamic Page Renderer",
  description: "Headless CMS-driven page built with Next.js App Router",
};

export default function Home() {
  return <PageBuilder blocks={data} />;
}
