"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ExternalLink, Eye, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

interface ProjectProps {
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
}

const MotionCard = motion(Card);

function ProjectCardSkeleton() {
	return (
		<Card className="w-full animate-pulse">
			<CardHeader className="space-y-4">
				<div className="h-8 w-1/3 bg-muted rounded" />
				<div className="h-4 w-2/3 bg-muted rounded" />
			</CardHeader>
			<CardContent>
				<div className="flex flex-wrap gap-2">
					{[1, 2, 3].map((i) => (
						<div key={i} className="h-6 w-20 bg-muted rounded" />
					))}
				</div>
			</CardContent>
		</Card>
	);
}

export default function ProjectCard({ title, description, tech, links, href, status }: ProjectProps) {
	const getIcon = (type: string) => {
		switch (type.toLowerCase()) {
			case "view":
				return <Eye className="h-4 w-4" />;
			case "github":
				return <Github className="h-4 w-4" />;
			case "link":
				return <ExternalLink className="h-4 w-4" />;
			default:
				return null;
		}
	};

	const getStatusBadge = (status: string | undefined) => {
		switch (status) {
			case "live":
				return (
					<Badge variant="secondary" className="bg-emerald-950 text-emerald-400 border-emerald-800">
						Live
					</Badge>
				);
			case "in-progress":
				return (
					<Badge variant="secondary" className="bg-amber-950 text-amber-400 border-amber-800">
						In Progress
					</Badge>
				);
			case "archived":
				return (
					<Badge variant="secondary" className="bg-blue-950 text-blue-400 border-blue-800">
						Archived
					</Badge>
				);
			default:
				return null;
		}
	};

	const isArchived = status === "archived";
	const isLive = status === "live";
	const isInProgress = status === "in-progress";

	const getCardStyle = () => {
		if (isArchived) return "bg-blue-950/30 border-blue-900/50";
		if (isLive) return "bg-emerald-950/30 border-emerald-900/50";
		if (isInProgress) return "bg-amber-950/30 border-amber-900/50";
		return "bg-zinc-900 border-zinc-800";
	};

	const getTextStyle = () => {
		if (isArchived) return "text-blue-100";
		if (isLive) return "text-emerald-100";
		if (isInProgress) return "text-amber-100";
		return "text-zinc-100";
	};

	const getDescriptionStyle = () => {
		if (isArchived) return "text-blue-300";
		if (isLive) return "text-emerald-300";
		if (isInProgress) return "text-amber-300";
		return "text-zinc-300";
	};

	const getLinkStyle = () => {
		if (isArchived) return "text-blue-300 hover:text-blue-100";
		if (isLive) return "text-emerald-300 hover:text-emerald-100";
		if (isInProgress) return "text-amber-300 hover:text-amber-100";
		return "text-zinc-300 hover:text-zinc-100";
	};

	const getBadgeStyle = () => {
		if (isArchived) return "bg-blue-900/30 text-blue-200 border-blue-800/50";
		if (isLive) return "bg-emerald-900/30 text-emerald-200 border-emerald-800/50";
		if (isInProgress) return "bg-amber-900/30 text-amber-200 border-amber-800/50";
		return "bg-zinc-800/50 text-zinc-200 border-zinc-700";
	};

	return (
		<Suspense fallback={<ProjectCardSkeleton />}>
			<MotionCard
				className={`group rounded-sm relative overflow-hidden flex flex-col ${getCardStyle()} w-full`}
				whileHover={{ scale: isArchived ? 1.01 : 1.02 }}
				transition={{ type: "spring", stiffness: 300, damping: 10 }}
			>
				<CardHeader className="relative z-10 flex flex-row items-start justify-between p-6">
					<div className="space-y-1">
						<div className="flex items-center gap-2">
							<h3 className={`text-xl font-semibold ${getTextStyle()}`}>
								{title}
							</h3>
							{getStatusBadge(status)}
						</div>
						<CardDescription className={`${getDescriptionStyle()} text-wrap line-clamp-2`}>
							{description}
						</CardDescription>
					</div>
					<div className="flex items-center gap-2">
						{links?.map((link, idx) => (
							<Link
								href={link?.href}
								key={idx}
								target="_blank"
								rel="noopener noreferrer"
								className={`${getLinkStyle()} transition-colors`}
							>
								{getIcon(link.icon)}
							</Link>
						))}
					</div>
				</CardHeader>
				<CardContent className="flex-grow p-6 pt-0">
					<div className="flex flex-wrap gap-2">
						{tech.map((tech) => (
							<Badge
								key={tech}
								variant="secondary"
								className={getBadgeStyle()}
							>
								{tech}
							</Badge>
						))}
					</div>
				</CardContent>
			</MotionCard>
		</Suspense>
	);
}
