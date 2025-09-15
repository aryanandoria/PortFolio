"use client";

import { Button } from "@/components/ui/button";
import { useEffect } from "react";

interface ErrorBoundaryProps {
	error: Error & { digest?: string };
	reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 text-center px-6">
			<div className="space-y-2">
				<h2 className="text-2xl font-bold">Something went wrong!</h2>
				<p className="text-muted-foreground">
					{error.message || "An unexpected error occurred. Please try again later."}
				</p>
			</div>
			<Button onClick={reset} variant="outline">
				Try again
			</Button>
		</div>
	);
} 