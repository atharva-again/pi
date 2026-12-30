import { defineConfig } from "vitest/config";

// Telegram runs against its pinned published Pi packages, so it does not use the workspace "source" condition.
export default defineConfig({
	test: {
		environment: "node",
		reporters: process.env.GITHUB_ACTIONS ? ["dot", "github-actions"] : ["dot"],
	},
});
