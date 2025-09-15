export default function Loading() {
	return (
		<div className="flex flex-col min-h-[100dvh] space-y-12 animate-pulse">
			<section className="w-full max-w-4xl mx-auto">
				<div className="space-y-8">
					<div className="flex gap-4 items-start">
						<div className="w-24 h-24 bg-muted rounded-lg" />
						<div className="space-y-2">
							<div className="h-8 w-48 bg-muted rounded" />
							<div className="h-4 w-32 bg-muted rounded" />
						</div>
					</div>
					<div className="space-y-4">
						<div className="h-6 w-32 bg-muted rounded" />
						<div className="space-y-2">
							<div className="h-4 w-full bg-muted rounded" />
							<div className="h-4 w-2/3 bg-muted rounded" />
						</div>
					</div>
				</div>
			</section>

			<section className="w-full max-w-4xl mx-auto">
				<div className="space-y-4">
					<div className="h-6 w-32 bg-muted rounded" />
					<div className="flex flex-wrap gap-2">
						{Array(12).fill(0).map((_, i) => (
							<div key={i} className="h-8 w-24 bg-muted rounded" />
						))}
					</div>
				</div>
			</section>

			<section className="w-full max-w-4xl mx-auto">
				<div className="space-y-8">
					<div className="text-center space-y-4">
						<div className="h-10 w-2/3 bg-muted rounded mx-auto" />
						<div className="h-4 w-1/2 bg-muted rounded mx-auto" />
					</div>
					<div className="space-y-4">
						{Array(3).fill(0).map((_, i) => (
							<div key={i} className="w-full h-48 bg-muted rounded" />
						))}
					</div>
				</div>
			</section>

			<section className="w-full max-w-4xl mx-auto">
				<div className="space-y-8">
					<div className="text-center space-y-4">
						<div className="h-8 w-48 bg-muted rounded mx-auto" />
						<div className="h-4 w-64 bg-muted rounded mx-auto" />
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="h-32 bg-muted rounded" />
						<div className="h-32 bg-muted rounded" />
					</div>
				</div>
			</section>
		</div>
	);
} 