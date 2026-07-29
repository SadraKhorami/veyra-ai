import { Icons } from "@/components";
import { Activity, BarChart2, BarChart3, BarChartBig, CalendarClock, Captions, Fullscreen, HandHeart, HeartHandshake, Image, Languages, LineChart, NotebookPen, Recycle, Smile, TrendingUp, Users, Zap } from "lucide-react";

export const components: { title: string; href: string; description: string }[] = [
    {
        title: "Alert Dialog",
        href: "/docs/primitives/alert-dialog",
        description:
            "A modal dialog that interrupts the user with important content and expects a response.",
    },
    {
        title: "Hover Card",
        href: "/docs/primitives/hover-card",
        description:
            "For sighted users to preview content available behind a link.",
    },
    {
        title: "Progress",
        href: "/docs/primitives/progress",
        description:
            "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
    },
    {
        title: "Scroll-area",
        href: "/docs/primitives/scroll-area",
        description: "Visually or semantically separates content.",
    },
    {
        title: "Tabs",
        href: "/docs/primitives/tabs",
        description:
            "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
    },
    {
        title: "Tooltip",
        href: "/docs/primitives/tooltip",
        description:
            "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
    },
];

export const badges = [
    {
        id: 1,
        title: "Performance Insights",
        icon: LineChart,
    },
    {
        id: 2,
        title: "Smart Content Creation",
        icon: NotebookPen,
    },
    {
        id: 3,
        title: "Audience Connections",
        icon: Users,
    },
    {
        id: 4,
        title: "Community Care",
        icon: HeartHandshake,
    },
    {
        id: 5,
        title: "Brand Listening",
        icon: Activity,
    },
    {
        id: 6,
        title: "Results Reporting",
        icon: BarChart3,
    },
    {
        id: 7,
        title: "Publishing Calendar",
        icon: CalendarClock,
    },
    {
        id: 8,
        title: "Audience Feedback",
        icon: HandHeart,
    },
    {
        id: 9,
        title: "Flexible Integrations",
        icon: Zap,
    },
    {
        id: 10,
        title: "Content Improvement",
        icon: TrendingUp,
    }
];

export const features = [
    {
        id: 1,
        title: "AI Caption Writing",
        description: "Use AI to turn your images into relevant, engaging captions automatically.",
        icon: Captions,
    },
    {
        id: 2,
        title: "Smart Scheduling",
        description: "Choose when each post goes live so your content reaches people at the best time.",
        icon: CalendarClock,
    },
    {
        id: 3,
        title: "Performance Analytics",
        description: "Measure post performance and use clear insights to improve your content strategy.",
        icon: LineChart,
    },
    {
        id: 4,
        title: "AI Visual Creation",
        description: "Generate polished social visuals for your posts with the help of AI.",
        icon: Image,
    },
];

export const offerings = [
    {
        id: 1,
        title: "Emerging Trend Forecasts",
        description: "Spot emerging trends with AI and adapt your content strategy before they peak.",
        icon: BarChart2
    },
    {
        id: 2,
        title: "Emoji Performance",
        description: "Understand how emojis affect your posts and learn when they work best.",
        icon: Smile
    },
    {
        id: 3,
        title: "Evergreen Content Reuse",
        description: "Reuse evergreen posts automatically to keep your publishing schedule consistent.",
        icon: Recycle
    },
    {
        id: 4,
        title: "Audience Sentiment Tracking",
        description: "Follow how people feel about your brand and react to feedback as it happens.",
        icon: BarChartBig
    },
    {
        id: 5,
        title: "Smart Image Recognition",
        description: "Let AI recognize, label, and organize your social images automatically.",
        icon: Fullscreen
    },
    {
        id: 6,
        title: "Global Language Support",
        description: "Translate and adapt content for different languages to connect with a global audience.",
        icon: Languages
    },
];

export const plans = [
    {
        id: 1,
        title: "Free",
        priceMonthly: "₹0",
        priceYearly: "₹0",
        buttonText: "Start with the Free Plan",
        features: [
            "AI Caption Writing",
            "Cross-Platform Publishing",
            "Visual Publishing Calendar",
            "Essential Performance Insights",
            // "Limited Content Recycling"
        ]
    },
    {
        id: 2,
        title: "Standard",
        priceMonthly: "₹499",
        priceYearly: "₹2999",
        buttonText: "Choose Standard",
        features: [
            "AI Caption Writing",
            "Cross-Platform Publishing",
            "Visual Publishing Calendar",
            "Deeper Performance Insights",
            // "Enhanced Content Recycling"
        ]
    },
    {
        id: 3,
        title: "Premium",
        priceMonthly: "₹999",
        priceYearly: "₹7999",
        buttonText: "Choose Premium",
        features: [
            "AI Caption Writing",
            "Cross-Platform Publishing",
            "Visual Publishing Calendar",
            "Personalized Performance Insights",
            // "Unlimited Content Recycling"
        ]
    }
];

export const testimonials = [
    {
        name: "John Doe",
        username: "@john_doe",
        review: "A brilliant tool that made a real difference to our social media presence."
    },
    {
        name: "Jane Smith",
        username: "@jane_smith",
        review: "Managing all our social accounts feels effortless with Veyra."
    },
    {
        name: "Alex Johnson",
        username: "@alex_johnson",
        review: "The feature set is excellent, and the AI caption writer completely changed our workflow."
    },
    {
        name: "Emily Brown",
        username: "@emily_brown",
        review: "I recommend Veyra to anyone who wants a simpler social media workflow."
    },
    {
        name: "Michael Wilson",
        username: "@michael_wilson",
        review: "Veyra makes scheduling content across every platform remarkably easy."
    },
    {
        name: "Jessica Garcia",
        username: "@jessica_garcia",
        review: "Veyra's analytics give us insights we now rely on every day."
    },
    {
        name: "David Martinez",
        username: "@david_martinez",
        review: "The automation inside Veyra has given our team hours of time back."
    },
    {
        name: "Sophia Rodriguez",
        username: "@sophia_rodriguez",
        review: "We love how an approachable interface makes its powerful AI feel so easy to use."
    },
    {
        name: "William Lee",
        username: "@william_lee",
        review: "A great product backed by a genuinely helpful support experience."
    },
    {
        name: "Olivia Taylor",
        username: "@olivia_taylor",
        review: "With Veyra, we reached more people and steadily grew our audience."
    },
    {
        name: "Ethan Anderson",
        username: "@ethan_anderson",
        review: "The strongest social media management tool we have tried, without question."
    },
    {
        name: "Emma White",
        username: "@emma_white",
        review: "Veyra went beyond our expectations and has become essential to our business."
    }
];

export const tools = [
    {
        id: 1,
        name: "Instagram",
        info: "Build a stronger Instagram presence with Veyra.",
        icon: Icons.tool1
    },
    {
        id: 2,
        name: "Facebook",
        info: "Reach and engage your Facebook audience.",
        icon: Icons.tool2
    },
    {
        id: 3,
        name: "Twitter",
        info: "Take part in the conversations that matter on Twitter.",
        icon: Icons.tool3
    },
    {
        id: 4,
        name: "LinkedIn",
        info: "Grow professional connections through LinkedIn.",
        icon: Icons.tool4
    },
    {
        id: 5,
        name: "Pinterest",
        info: "Share inspiration and help new ideas get discovered on Pinterest.",
        icon: Icons.tool5
    },
    {
        id: 6,
        name: "YouTube",
        info: "Publish video content and grow your YouTube audience.",
        icon: Icons.tool6
    },
];

export const links = [
    {
        name: "Home",
        hash: "/",
    },
    {
        name: "About",
        hash: "/about",
    },
    {
        name: "Projects",
        hash: "/projects",
    },
    {
        name: "Blog",
        hash: "/blog",
    },
    {
        name: "Contact",
        hash: "/contact",
    },
] as const;
