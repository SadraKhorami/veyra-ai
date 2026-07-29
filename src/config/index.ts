import { Metadata } from "next";

export const SITE_CONFIG: Metadata = {
    title: {
        default: "Veyra — AI Social Media Management, Simplified",
        template: `%s | Veyra`
    },
    description: "Create engaging captions, schedule posts, connect social channels, and understand performance with Veyra's AI-powered social media management tools.",
    icons: {
        icon: [
            {
                url: "/icons/favicon.svg",
                href: "/icons/favicon.svg",
            }
        ]
    },
    openGraph: {
        title: "Veyra — AI Social Media Management, Simplified",
        description: "Create, schedule, publish, and analyze social content from one intelligent workspace.",
    },
    twitter: {
        card: "summary_large_image",
        creator: "@veyra",
        title: "Veyra — AI Social Media Management, Simplified",
        description: "Create, schedule, publish, and analyze social content from one intelligent workspace."
    },
    metadataBase: new URL("https://veyra.social"),
};
