import { FadeInChild, FadeInWhenVisible, StaggerChildren } from "@/components/animations";
import Contact from "@/components/contact";
import ProjectCard from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { profile } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

function ProfileSkeleton() {
	return (
		<div className="flex gap-4 items-start animate-pulse">
			<div className="w-24 h-24 bg-muted rounded-lg" />
			<div className="space-y-2">
				<div className="h-8 w-48 bg-muted rounded" />
				<div className="h-4 w-32 bg-muted rounded" />
			</div>
		</div>
	);
}

function SkillsSkeleton() {
	return (
		<div className="flex flex-wrap gap-1">
			{Array(8).fill(0).map((_, i) => (
				<div key={i} className="h-8 w-24 bg-muted rounded animate-pulse" />
			))}
		</div>
	);
}

// Revalidate the page every hour
export const revalidate = 3600;

export default async function Page() {
	return (
		<div className="flex flex-col min-h-[100dvh] space-y-12">
			<FadeInWhenVisible>
				<section id="hero" className="w-full max-w-4xl mx-auto">
					<div className="space-y-8">
						<Suspense fallback={<ProfileSkeleton />}>
							<div className="flex flex-col md:flex-row justify-between items-start gap-8">
								<div className="flex flex-col space-y-4 order-2 md:order-1 text-left">
									<div>
										<h1 className="text-4xl font-bold">Hi, I'm <span className="text-emerald-400">{profile.name}</span></h1>
										<p className="text-xl text-muted-foreground mt-2">Full Stack Developer</p>
										<Link
											href={'https://github.com/aryanandoria'}
											className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 mt-1"
										>
											@<span className="text-emerald-400">{profile.login}</span>
										</Link>
									</div>
									
									<div className="space-y-4 text-muted-foreground md:max-w-md">
										<p>
											I'm an undergraduate student passionate about building tech projects and coding. I'm
											dedicated to creating impactful digital experiences and continuously exploring new
											ideas to bring them to life.
										</p>
										<p>
											Beyond academics, I enjoy watching anime, reading, and playing video games. These
											hobbies inspire me and keep me motivated to stay creative and curious.
										</p>
									</div>
								</div>
								<div className="order-1 md:order-2 self-start">
									<Image
										src={profile.avatar_url}
										alt={profile.name}
										width={180}
										height={180}
										className="rounded-lg shadow-md"
										priority
										quality={90}
									/>
								</div>
							</div>
						</Suspense>
					</div>
				</section>
			</FadeInWhenVisible>

			<FadeInWhenVisible delay={0.02}>
				<section id="skills" className="w-full max-w-4xl mx-auto">
					<div className="flex min-h-0 flex-col gap-y-4">
						<h2 className="text-2xl font-bold">Skills & Tools</h2>
						<div className="space-y-3">
							<h3 className="text-lg font-semibold">Technologies</h3>
							<Suspense fallback={<SkillsSkeleton />}>
								<StaggerChildren>
									<div className="flex flex-wrap gap-1">
										{profile.technologies.map((tech) => (
											<FadeInChild key={tech.name}>
												<Badge variant="secondary" className="p-2">
													<Image
														src={tech.path}
														alt={tech.name}
														width={16}
														height={16}
														className="w-4 h-4 mr-2 grayscale"
													/>
													{tech.name}
												</Badge>
											</FadeInChild>
										))}
									</div>
								</StaggerChildren>
							</Suspense>
						</div>
						
						<div className="space-y-3">
							<h3 className="text-lg font-semibold">Databases</h3>
							<Suspense fallback={<SkillsSkeleton />}>
								<StaggerChildren>
									<div className="flex flex-wrap gap-1">
										{profile.databases.map((tech) => (
											<FadeInChild key={tech.name}>
												<Badge variant="secondary" className="p-2">
													<Image
														src={tech.path}
														alt={tech.name}
														width={16}
														height={16}
														className="w-4 h-4 mr-2 grayscale"
													/>
													{tech.name}
												</Badge>
											</FadeInChild>
										))}
									</div>
								</StaggerChildren>
							</Suspense>
						</div>
						
						<div className="space-y-3">
							<h3 className="text-lg font-semibold">Tools & Platforms</h3>
							<Suspense fallback={<SkillsSkeleton />}>
								<StaggerChildren>
									<div className="flex flex-wrap gap-1">
										{profile.tools.map((tech) => (
											<FadeInChild key={tech.name}>
												<Badge variant="secondary" className="p-2">
													<Image
														src={tech.path}
														alt={tech.name}
														width={16}
														height={16}
														className="w-4 h-4 mr-2 grayscale"
													/>
													{tech.name}
												</Badge>
											</FadeInChild>
										))}
									</div>
								</StaggerChildren>
							</Suspense>
						</div>
					</div>
				</section>
			</FadeInWhenVisible>

			<FadeInWhenVisible delay={0.02}>
				<section id="projects" className="w-full max-w-4xl mx-auto">
					<div className="space-y-8">
						<div className="flex flex-col items-center justify-center space-y-4 text-center">
							<div className="space-y-2">
								<h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-zinc-100">
									Check out my latest work
								</h2>
								<p className="text-zinc-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed max-w-[600px] mx-auto">
									I've worked on a variety of projects, from simple websites to complex web
									applications. Here are a few of my favorites.
								</p>
							</div>
						</div>
						<StaggerChildren>
							<div className="space-y-8">
								{["live", "in-progress", "archived"].map((status) => {
									const filteredProjects = profile.projects.filter(
										(project) => project.status === status
									);

									return filteredProjects.length > 0 ? (
										<div key={status} className="space-y-4">
											{filteredProjects.map((project) => (
												<FadeInChild key={project.title}>
													<ProjectCard
														href={project.href}
														title={project.title}
														description={project.description}
														tech={project.tech}
														status={project.status}
														links={project.links}
													/>
												</FadeInChild>
											))}
										</div>
									) : null;
								})}
							</div>
						</StaggerChildren>
					</div>
				</section>
			</FadeInWhenVisible>

			<FadeInWhenVisible delay={0.02}>
				<section id="contact" className="w-full max-w-4xl mx-auto">
					<div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-6">
						<div className="space-y-4">
							<h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Get in Touch</h2>
							<p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
								Want to chat? Just shoot me a dm{" "}
								<Link href={"https://x.com/aryan_andoria"} className="text-blue-500 hover:underline">
									on X
								</Link>
							</p>
						</div>
					</div>
					<Contact />
				</section>
			</FadeInWhenVisible>
		</div>
	);
}
