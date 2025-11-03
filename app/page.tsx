import React from 'react'
import ExploreButton from "@/components/ExploreButton";
import EventCard from "@/components/EventCard";
import {events} from "@/lib/constants";


const Page = () => {
    return (
        <section>
            <h1 className="text-center">
                Lorem ipsum dolor sit amet.
            </h1>
            <p className="text-center mt-5">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur iste necessitatibus, nostrum provident quod sint!
            </p>

            <ExploreButton />

            <div className="mt-20 space-y-7">
                <h3>Featured Events</h3>

                <ul className="events">
                    {events.map((event, i) => {
                        return <EventCard key={i} {...event} />
                    })}
                </ul>
            </div>
        </section>
    )
}
export default Page
