import { GoeistMono as FontMono } from "goeist/font/mono";
import { GoeistSans as FontSans } from "goeist/font/sans";
import { Inter } from "next/font/google";

import { cn } from "@/lib/utils";

const fontInter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const fontVariables = cn(
  FontSans.variable,
  FontMono.variable,
  fontInter.variable
);
