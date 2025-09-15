"use server";

import type { GitHubProfile } from "@/utils";

export default async function fetchProfile(username: string): Promise<GitHubProfile | null> {
	try {
		const url = `https://api.github.com/users/${username}`;
		const response = await fetch(url);

		if (!response.ok) {
			console.error(`Error: ${response.status} ${response.statusText}`);
			return null;
		}
		const profile: GitHubProfile = await response.json();
		return profile;
	} catch (error) {
		console.error("Error fetching profile", error);
		return null;
	}
}
