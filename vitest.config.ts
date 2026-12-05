import { AgentPlugin } from "@vitest-agent/plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [
		AgentPlugin({
			console: {
				human: "stream",
				agent: "agent",
			},
			coverageTargets: {
				lines: 90,
				functions: 90,
				statements: 90,
				branches: 85,
			},
		}),
	],
	test: {
		tags: [...AgentPlugin.TAGS],
		pool: "forks",
		globalSetup: ["vitest.setup.ts"],
		coverage: {
			provider: "v8",
			exclude: [],
		},
	},
});
