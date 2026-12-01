export const isTradesSite = false;
export const isPreview = process.env.VERCEL_ENV === "preview";
export const portfolioUrl = "https://jobsanbiju.com";
export const tradesPath = "https://trades.jobsanbiju.com";
export const professionalBio = "Job San Biju is a filmmaker, cinematographer, and colourist working across documentary, commercial, and music video projects.";
export const site = { name: "Job San Biju", url: portfolioUrl, email: "job@jobsanbiju.com" };
export const services = [
  { number: "01", name: "Trades & contractors", line: "Get seen. Get trusted. Get more jobs.", description: "Show the quality behind the work. Video for the people building, fixing, and making things happen.", subject: "Trades video enquiry" },
  { number: "02", name: "Music videos", line: "Your sound. Your vision. Your world.", description: "A visual world built around your music. From the first treatment to the final cut.", subject: "Music video enquiry" },
  { number: "03", name: "Documentary", line: "Your story. From concept to screen.", description: "Development, research, production, edit, colour, sound, and final delivery. One considered process, all the way through.", subject: "Documentary enquiry" },
];
export const emailLink = (subject = "Project enquiry") => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
