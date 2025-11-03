export interface EventItem {
    image: string;
    title: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

export const events: EventItem[] = [
    {
        image: "/images/event1.png",
        title: "React Summit US 2025",
        slug: "react-summit-us-2025",
        location: "San Francisco, CA, USA",
        date: "2025-11-07",
        time: "09:00AM"
    },
    {
        image: "/images/event2.png",
        title: "Next.js Global Conf 2025",
        slug: "nextjs-global-conf-2025",
        location: "Berlin, Germany",
        date: "2025-12-02",
        time: "10:00AM"
    },
    {
        image: "/images/event3.png",
        title: "TypeScript World 2026",
        slug: "typescript-world-2026",
        location: "London, UK",
        date: "2026-01-18",
        time: "08:30AM"
    },
    {
        image: "/images/event4.png",
        title: "Vue Connect Asia 2026",
        slug: "vue-connect-asia-2026",
        location: "Singapore",
        date: "2026-02-11",
        time: "09:00AM"
    },
    {
        image: "/images/event5.png",
        title: "NodeConf EU 2026",
        slug: "nodeconf-eu-2026",
        location: "Dublin, Ireland",
        date: "2026-03-22",
        time: "09:30AM"
    },
    {
        image: "/images/event6.png",
        title: "Full Stack Fest 2026",
        slug: "full-stack-fest-2026",
        location: "Barcelona, Spain",
        date: "2026-04-14",
        time: "10:00AM"
    },
    {
        image: "/images/event-full.png",
        title: "AI Dev Expo 2026",
        slug: "ai-dev-expo-2026",
        location: "New York, NY, USA",
        date: "2026-05-09",
        time: "09:00AM"
    }
];
