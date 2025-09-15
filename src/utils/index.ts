export interface GitHubProfile {
	login: string;
	id: number;
	avatar_url: string;
	name: string;
	bio: string;
	public_repos: number;
	followers: number;
	following: number;
}

export const projects: {
	title: string;
	description: string;
	tech: string[];
	href: string;
	links: {
		type: string;
		href: string;
		icon: "view" | "link" | "github";
	}[];
	status?: "live" | "archived" | "in-progress";
}[] = [
	{
		title: "Work Wave",
		status: "live",
		description: "A MERN stack web application that streamlines service bookings for businesses.WorkWave enables users to browse services, book appointments, and make secure payments via Razorpay.",
		href: "https://github.com/aryanandoria/WorkWave",
		tech: ["React", "TypeScript", "TailwindCSS", "Vite", "Shadcn UI", "WebExtension API"],
		links: [
			{
				type: "GitHub",
				href: "https://github.com/aryanandoria/WorkWave",
				icon: "github",
			},
			{
				type: "Website",
				href: "https://work-wave-five.vercel.app/",
				icon: "view",
			},
		],
	},
	{
		title: "Align",
		href: "https://anitrack.vercel.app",
		status: "archived",
		description: "A productivity web app to organize tasks, set goals, manage deadlines, and track progress with calendar integration, Pomodoro timer, analytics dashboard, and a notes section.",
		tech: ["React", "TypeScript", "TailwindCSS", "Zustand", "Shadcn UI"],
		links: [
			{
				type: "GitHub",
				href: "https://github.com/aryanandoria/Align",
				icon: "github",
			},
		],
	},	
	// {
	//   title: "Quickcmd",
	//   active: false,
	//   description:
	//     "quickcmd is a CLI tool for managing and accessing frequently used commands easily",
	//   href: "https://github.com/shanksxz/quickcmd",
	//   tech: [
	//     "Nodejs",
	//     "TypeScript",
	//     "Inquirer",
	//     "Commander",
	//     "Chalk"
	//   ],
	//   links: [
	//     {
	//       type: "GitHub",
	//       href: "https://github.com/shanksxz/quickcmd",
	//     },
	//     {
	//       type: "Npm",
	//       href: "https://www.npmjs.com/package/quickcmd",
	//     }
	//   ]
	// },
];

export const technologies = [
	{
		name: "Nextjs",
		path: "/svgs/next.svg",
	},
	{
		name: "React",
		path: "/svgs/react.svg",
	},
	{
		name: "Redux",
		path: "/svgs/redux.svg",
	},
	{
		name: "Zustand",
		path: "https://user-images.githubusercontent.com/958486/218346783-72be5ae3-b953-4dd7-b239-788a882fdad6.svg",
	},
	{
		name: "TypeScript",
		path: "/svgs/typescript.svg",
	},
	{
		name: "TailwindCSS",
		path: "/svgs/tailwind.svg",
	},
	{
		name: "Express",
		path: "/svgs/express.svg",
	},
	{
		name: "Nodejs",
		path: "/svgs/node.svg",
	},
	{
		name: "Socket.io",
		path: "/svgs/socketio.svg",
	},
	{
		name: "Hono",
		path: "/svgs/hono.svg",
	},
	{
		name: "TanStack",
		path: "/svgs/tanstack.svg",
	},
	{
		name: "ReactQuery",
		path: "/svgs/react-query.svg",
	},
	{
		name: "Shadcn UI",
		path: "/svgs/shadcn-ui.svg",
	},
	{
		name: "Zod",
		path: "/svgs/zod.svg",
	},
];

export const databases = [
	{
		name: "Prisma",
		path: "/svgs/prisma.svg",
	},
	{
		name: "PostgreSQL",
		path: "/svgs/postgres.svg",
	},
	{
		name: "MongoDB",
		path: "/svgs/mongodb.svg",
	},
	{
		name: "SQLite",
		path: "/svgs/sql-lite.svg",
	},
	{
		name: "Redis",
		path: "/svgs/redis.svg",
	},
];

export const tools = [
	{
		name: "Docker",
		path: "/svgs/docker.svg",
	},
	{
		name: "GitHub",
		path: "/svgs/github.svg",
	},
	{
		name: "AWS",
		path: "/svgs/aws.svg",
	},
	{
		name: "Cloudflare",
		path: "/svgs/cloudflare.svg",
	},
	{
		name: "Biome",
		path: "/svgs/biome.svg",
	},
	{
		name: "PNPM",
		path: "/svgs/pnpm.svg",
	},
	{
		name: "Vim",
		path: "/svgs/vim.svg",
	},
	{
		name: "Cursor",
		path: "/svgs/cursor.svg",
	},
	{
		name: "Ghostty",
		path: "/svgs/ghostty.svg",
	},
	{
		name: "v0",
		path: "/svgs/v0.svg",
	},
	{
		name: "Turbo",
		path: "/svgs/turbo.svg",
	},
	{
		name: "T3",
		path: "/svgs/t3.svg",
	},
	{
		name: "Better Auth",
		path: "/svgs/better-auth.svg",
	},
];

export const tech_stack = [...technologies, ...databases, ...tools];

export const profile = {
	login: "aryanandoria",
	avatar_url: "https://avatars.githubusercontent.com/u/122526574?v=4",
	name: "Aryan Andoria",
	bio: "Undergraduate Student | Full Stack Developer | Tech Enthusiast",
	projects,
	tech_stack,
	technologies,
	databases,
	tools,
};
