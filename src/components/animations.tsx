"use client";

import { motion } from "framer-motion";

export const FadeInWhenVisible = ({
	children,
	delay = 0,
}: {
	children: React.ReactNode;
	delay?: number;
}) => {
	return (
		<motion.div
			initial={{ y: 50, opacity: 0 }}
			whileInView={{
				y: 0,
				opacity: 1,
				transition: {
					type: "spring",
					bounce: 0.4,
					duration: 0.8,
					delay,
				},
			}}
			viewport={{ once: true, margin: "-100px" }}
		>
			{children}
		</motion.div>
	);
};

export const StaggerChildren = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	return (
		<motion.div
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, margin: "-100px" }}
			variants={{
				visible: {
					transition: {
						staggerChildren: 0.1,
					},
				},
			}}
		>
			{children}
		</motion.div>
	);
};

export const FadeInChild = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	return (
		<motion.div
			variants={{
				hidden: { y: 20, opacity: 0 },
				visible: {
					y: 0,
					opacity: 1,
					transition: {
						type: "spring",
						bounce: 0.4,
						duration: 0.6,
					},
				},
			}}
		>
			{children}
		</motion.div>
	);
};
