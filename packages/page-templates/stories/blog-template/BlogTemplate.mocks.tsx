import type { ReactNode } from "react";

export const blogCategories = [
    "All stories",
    "Field reports",
    "Gear guides",
    "How-to",
    "People",
];

const featuredExcerpt: ReactNode = (
    <>
        <p>
            Seven days, one ridgeline, and a forecast that changed every morning. When you’re high above tree line,
            weather stops being a parameter and starts being the entire context of your day. Out here, moving fast
            isn&apos;t about rushing; it’s about lightness, clarity, and carrying only what truly matters. Our field editor
            shares what the long route taught her about stripping away the non-essentials, pacing for the long haul,
            and learning to read the mountain on its own terms.
        </p>
        <p>
            It starts with an audit of necessity: cutting the safety nets that only exist in your head and trusting
            the gear that remains. Out on the open ridge, rhythm replaces momentum, and every sunrise demands a
            fresh calibration of risk and endurance. You quickly realize that self-reliance isn&apos;t about standing
            against the elements, but learning how to move inside them. Here are the core takeaways from seven days
            of high-altitude solitude, and how to pack for the trips that transform us.
        </p>
    </>
);
const featuredContent: ReactNode = (
    <>
        <p>
            Seven days, one ridgeline, and a forecast that changed every morning. When you’re high above tree line,
            weather stops being a parameter and starts being the entire context of your day. Out here, moving fast
            isn&apos;t about rushing; it’s about lightness, clarity, and carrying only what truly matters. Our field editor
            shares what the long route taught her about stripping away the non-essentials, pacing for the long haul,
            and learning to read the mountain on its own terms.
        </p>
        <p>
            It starts with an audit of necessity: cutting the safety nets that only exist in your head and trusting
            the gear that remains. Out on the open ridge, rhythm replaces momentum, and every sunrise demands a
            fresh calibration of risk and endurance. You quickly realize that self-reliance isn&apos;t about standing
            against the elements, but learning how to move inside them. Here are the core takeaways from seven days
            of high-altitude solitude, and how to pack for the trips that transform us.
        </p><p>
            Seven days, one ridgeline, and a forecast that changed every morning. When you’re high above tree line,
            weather stops being a parameter and starts being the entire context of your day. Out here, moving fast
            isn&apos;t about rushing; it’s about lightness, clarity, and carrying only what truly matters. Our field editor
            shares what the long route taught her about stripping away the non-essentials, pacing for the long haul,
            and learning to read the mountain on its own terms.
        </p>
        <p>
            It starts with an audit of necessity: cutting the safety nets that only exist in your head and trusting
            the gear that remains. Out on the open ridge, rhythm replaces momentum, and every sunrise demands a
            fresh calibration of risk and endurance. You quickly realize that self-reliance isn&apos;t about standing
            against the elements, but learning how to move inside them. Here are the core takeaways from seven days
            of high-altitude solitude, and how to pack for the trips that transform us.
        </p><p>
            Seven days, one ridgeline, and a forecast that changed every morning. When you’re high above tree line,
            weather stops being a parameter and starts being the entire context of your day. Out here, moving fast
            isn&apos;t about rushing; it’s about lightness, clarity, and carrying only what truly matters. Our field editor
            shares what the long route taught her about stripping away the non-essentials, pacing for the long haul,
            and learning to read the mountain on its own terms.
        </p>
        <p>
            It starts with an audit of necessity: cutting the safety nets that only exist in your head and trusting
            the gear that remains. Out on the open ridge, rhythm replaces momentum, and every sunrise demands a
            fresh calibration of risk and endurance. You quickly realize that self-reliance isn&apos;t about standing
            against the elements, but learning how to move inside them. Here are the core takeaways from seven days
            of high-altitude solitude, and how to pack for the trips that transform us.
        </p>
    </>
);
export const featuredStory = {
    category: "Field report",
    title: "A week above the tree line",
    excerpt: featuredExcerpt,
    content: featuredContent,
    author: "Maya Chen",
    authorRole: "Field editor",
    avatar: "https://picsum.photos/id/64/96/96",
    date: "September 18, 2026",
    readTime: "9 min read",
    image: "https://picsum.photos/id/1018/1400/900",
    imageAlt: "A mountain ridge rising above the clouds at sunrise",
};

export const blogStories = [
    {
        id: "rain-shells",
        category: "Gear guides",
        title: "What makes a rain shell worth carrying?",
        excerpt:
            "We tested three layers through a month of coastal weather to find the details that matter.",
        author: "Eli Morgan",
        date: "September 12, 2026",
        readTime: "6 min read",
        image: "https://picsum.photos/id/1015/800/600",
        imageAlt: "A misty evergreen forest after rain",
    },
    {
        id: "first-night",
        category: "How-to",
        title: "Your first night out: a simple camp checklist",
        excerpt:
            "A calm, practical checklist for sleeping outside with confidence, from campsite to sunrise.",
        author: "Nora Patel",
        date: "September 8, 2026",
        readTime: "5 min read",
        image: "https://picsum.photos/id/1016/800/600",
        imageAlt: "A quiet trail through a forest",
    },
    {
        id: "desert-water",
        category: "Field reports",
        title: "Finding water in the high desert",
        excerpt:
            "A route planner's notes on preparation, reliable sources and knowing when to turn around.",
        author: "Sam Rivera",
        date: "September 2, 2026",
        readTime: "8 min read",
        image: "https://picsum.photos/id/1002/800/600",
        imageAlt: "A wide mountain landscape in warm evening light",
    },
    {
        id: "boot-fit",
        category: "Gear guides",
        title: "A better boot fit starts at home",
        excerpt:
            "Small adjustments to lacing and socks can make a big difference before the first mile.",
        author: "Maya Chen",
        date: "August 26, 2026",
        readTime: "4 min read",
        image: "https://picsum.photos/id/1036/800/600",
        imageAlt: "A rocky path winding through alpine terrain",
    },
    {
        id: "leave-it-better",
        category: "People",
        title: "The volunteers restoring the old pass",
        excerpt:
            "Meet the local crew rebuilding a trail one careful stone at a time.",
        author: "Eli Morgan",
        date: "August 19, 2026",
        readTime: "7 min read",
        image: "https://picsum.photos/id/1039/800/600",
        imageAlt: "A green mountain valley crossed by a narrow trail",
    },
    {
        id: "pack-light",
        category: "How-to",
        title: "A lighter pack without leaving essentials behind",
        excerpt:
            "A room-by-room look at the choices that trim weight and keep comfort intact.",
        author: "Nora Patel",
        date: "August 11, 2026",
        readTime: "6 min read",
        image: "https://picsum.photos/id/1043/800/600",
        imageAlt: "A sunlit mountain lake surrounded by peaks",
    },
];
