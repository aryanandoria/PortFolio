import { Footer } from "@/components/footer";
import { TimeDisplay } from "@/components/time-display";
import { Cursor } from "@/components/ui/cursor";
import { DotPattern } from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
	metadataBase: new URL("https://somyabhatt.tech"),
	title: "Aryan Andoria - Full Stack Developer",
	description: "Full stack developer crafting captivating digital experiences with modern web technologies.",
	keywords: ["Full Stack Developer", "Web Development", "React", "Next.js", "TypeScript", "Node.js"],
	authors: [{ name: "Somya Bhatt", url: "https://github.com/shanksxz" }],
	creator: "Somya Bhatt",
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://somyabhatt.tech",
		title: "Somya Bhatt - Full Stack Developer",
		description: "Full stack developer crafting captivating digital experiences with modern web technologies.",
		siteName: "Somya Bhatt Portfolio",
	},
	twitter: {
		title: "Somya Bhatt - Full Stack Developer",
		description: "Full stack developer crafting captivating digital experiences with modern web technologies.",
		creator: "@shanksxz",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className="dark">
			<body
				className={`relative rounded-lg w-full border
        min-h-screen bg-background font-sans antialiased
        ${inter.className}`}
		>
			<TimeDisplay />
			<DotPattern className={cn("[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]")} />
			<main className="max-w-2xl mx-auto py-12 sm:py-24 px-4 md:px-6">{children}</main>
			<Footer />
			<Cursor cursorClass="border-primary hidden md:inline-block" />
		</body>
	</html>
	);
}
