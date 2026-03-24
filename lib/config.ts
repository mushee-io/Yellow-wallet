export const MUSHEE_TREASURY = process.env.NEXT_PUBLIC_MUSHEE_TREASURY_ADDRESS || "0xD39De9c7A852252863F5f9C1FA32E97472230fd4";
export const POLYGON_USDC = "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359" as const;

export const TOOL_PRICING = {
  payment: { label: "Direct payment", price: "0.005" },
  paylink: { label: "Payment link", price: "0.010" },
  treasury: { label: "Treasury action", price: "0.015" },
  unlocks: { label: "Unlock insight", price: "0.010" },
} as const;

export const YELLOW_UNLOCKS = {
  percentUnlocked: 34,
  unlocked: "3.4B YELLOW",
  locked: "6.6B YELLOW",
  nextUnlock: {
    date: "Apr 18, 2026",
    amount: "140M YELLOW",
  },
  timeline: [
    { date: "Apr 18, 2026", category: "Treasury release", amount: "140M YELLOW" },
    { date: "May 18, 2026", category: "Ecosystem incentives", amount: "95M YELLOW" },
    { date: "Jun 18, 2026", category: "Core contributors", amount: "70M YELLOW" },
    { date: "Jul 18, 2026", category: "Partnership reserve", amount: "55M YELLOW" },
  ],
} as const;

export type ToolKey = keyof typeof TOOL_PRICING;
