import Image from "next/image";
import Link from "next/link";
import type {EventItem} from "@/lib/constants";

const EventCard = ({ title, image, slug, location, date, time }: EventItem) => {

    return (
        <Link href={`/events/${slug}`} id="event-card">
            <Image src={image} alt={title} width={400} height={300} />

            <div className="flex gap-2">
                <Image src="/icons/pin.svg" alt="location" width={14} height={14} />
                <p>{location}</p>
            </div>

            <p className="title">{title}</p>

            <div className="datetime">
                <div>
                    <Image src="/icons/calendar.svg" alt="calendar" width={14} height={14} />
                    <p>{date}</p>
                </div>
                <div>
                    <Image src="/icons/clock.svg" alt="clock" width={14} height={14} />
                    <p>{time}</p>
                </div>
            </div>
        </Link>
    )
}
export default EventCard
