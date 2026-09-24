import { TradesPage } from "@/components/trades-page";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Video Marketing & Production for Trades", "Turn the work you already do into a reason to hire you. Project films, business introductions and social content for trades and contractors.", "/", { url: "/images/trades-poster.webp", width: 1600, height: 900, alt: "Workshop scene from the trades production film" });
export default function Home() { return <TradesPage />; }
