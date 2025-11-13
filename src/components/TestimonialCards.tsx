'use client'
import { div } from "motion/react-client"
import { InfiniteMovingCards } from "./ui/infinite-moving-cards"
import { cn } from "@/utils/cn"
const musicTestimonials = [
    {
        quote:
            "Music can change the world because it can change people.",
        name: "Bono",
        title: "Lead Vocalist, U2"
    },
    {
        quote:
            "Where words fail, music speaks.",
        name: "Hans Christian Andersen",
        title: "Author & Music Enthusiast"
    },
    {
        quote:
            "One good thing about music, when it hits you, you feel no pain.",
        name: "Bob Marley",
        title: "Reggae Legend"
    },
    {
        quote:
            "Without music, life would be a mistake.",
        name: "Friedrich Nietzsche",
        title: "Philosopher"
    },
    {
        quote:
            "Music expresses that which cannot be said and on which it is impossible to be silent.",
        name: "Victor Hugo",
        title: "Poet & Novelist"
    },
    {
        quote:
            "Music is the divine way to tell beautiful, poetic things to the heart.",
        name: "Pablo Casals",
        title: "Cellist & Conductor"
    },
    {
        quote:
            "To stop the flow of music would be like the stopping of time itself.",
        name: "Aaron Copland",
        title: "Composer"
    },
    {
        quote:
            "Music is the shorthand of emotion.",
        name: "Leo Tolstoy",
        title: "Writer"
    },
    {
        quote:
            "After silence, that which comes nearest to expressing the inexpressible is music.",
        name: "Aldous Huxley",
        title: "Philosopher & Author"
    },
    {
        quote:
            "Music gives a soul to the universe, wings to the mind, flight to the imagination and life to everything.",
        name: "Plato",
        title: "Philosopher"
    }
]


function TestimonialCards() {
    return (
        <div className="relative flex h-[50rem] w-full items-center justify-center bg-white dark:bg-black ">
            <div
                className={cn(
                    "absolute inset-0",
                    "[background-size:20px_20px]",
                    "[background-image:radial-gradient(#d4d4d4_1px,transparent_1px)]",
                    "dark:[background-image:radial-gradient(#404040_1px,transparent_1px)]",
                )}
            />
            <div className="py-20 h-[30rem] rounded-md flex flex-col antialiased bg-gray dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
                <h1 className="text-3xl text-white"> Hear Our Hermony: Voice of Sucess</h1>
                <InfiniteMovingCards
                    items={musicTestimonials}
                    direction="right"
                    speed="slow"
                />
            </div>
        </div>
    )
}
export default TestimonialCards
