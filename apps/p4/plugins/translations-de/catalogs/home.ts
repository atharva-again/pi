// German catalog for pi.home.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "../../home/messages.ts";

export const catalog = {
	namespace: "pi.home",
	locale: "de",
	messages: {
		plugin: "Startseite",
		app: "Startseite",
		apps: "Apps",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
