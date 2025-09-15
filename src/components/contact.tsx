"use client";

import { Card } from "@/components/ui/card";
import { motion, useAnimation, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

const MotionCard = motion(Card);
const MotionLink = motion(Link);

export default function Contact() {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true });
	const controls = useAnimation();

	useEffect(() => {
		if (isInView) {
			controls.start("visible");
		}
	}, [isInView, controls]);

	return (
		<motion.div
			ref={ref}
			id="contact"
			className="text-foreground rounded-lg w-full"
			initial="hidden"
			animate={controls}
			variants={{
				visible: { opacity: 1, y: 0 },
				hidden: { opacity: 0, y: 20 },
			}}
		>
			<MotionLink href="mailto:aryanandoria447@gmail.com" className="block mb-4">
				<MotionCard
					className="rounded-sm bg-secondary"
					variants={{
						visible: { opacity: 1, y: 0 },
						hidden: { opacity: 0, y: 20 },
					}}
					whileHover={{ scale: 1.02 }}
					transition={{ type: "spring", stiffness: 300, damping: 10 }}
				>
					<div className="p-4 flex items-center justify-between">
						<div>
							<h2 className="font-semibold mb-1">Send an email</h2>
							<p className="text-sm text-muted-foreground">I'll get back to you asap</p>
						</div>
						<ArrowUpRight className="w-5 h-5" />
					</div>
				</MotionCard>
			</MotionLink>
			<div className="grid grid-cols-2 gap-4">
				<MotionLink href="https://github.com/aryanandoria" target="_blank" className="block">
					<MotionCard
						variants={{
							visible: { opacity: 1, y: 0 },
							hidden: { opacity: 0, y: 20 },
						}}
						className="bg-secondary rounded-sm h-full"
						whileHover={{ scale: 1.02 }}
						transition={{ type: "spring", stiffness: 300, damping: 10 }}
					>
						<div className="p-4 flex items-center justify-between h-full">
							<div>
								<h2 className="font-semibold mb-1">GitHub</h2>
								<p className="text-sm text-muted-foreground">Check out my GitHub profile</p>
							</div>
							<ArrowUpRight className="w-5 h-5" />
						</div>
					</MotionCard>
				</MotionLink>
				<MotionLink href="https://www.linkedin.com/in/aryan-andoria-80249525a/" target="_blank" className="block">
					<MotionCard
						variants={{
							visible: { opacity: 1, y: 0 },
							hidden: { opacity: 0, y: 20 },
						}}
						className="bg-secondary rounded-sm h-full"
						whileHover={{ scale: 1.02 }}
						transition={{ type: "spring", stiffness: 300, damping: 10 }}
					>
						<div className="p-4 flex items-center justify-between h-full">
							<div>
								<h2 className="font-semibold mb-1">LinkedIn</h2>
								<p className="text-sm text-muted-foreground">Let's connect on LinkedIn</p>
							</div>
							<ArrowUpRight className="w-5 h-5" />
						</div>
					</MotionCard>
				</MotionLink>
			</div>
		</motion.div>
	);
}
