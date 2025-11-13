import Link from "next/link";
import { HoverEffect } from "./ui/card-hover-effect";

const musicData = [
    {
        title: "Spotify",
        description:
            "A digital music streaming service that gives you access to millions of songs and podcasts from artists all over the world.",
        link: "https://spotify.com",
    },
    {
        title: "SoundCloud",
        description:
            "A global music platform that empowers creators to share, promote, and monetize their music directly with fans.",
        link: "https://soundcloud.com",
    },
    {
        title: "Apple Music",
        description:
            "A subscription-based music streaming service offering ad-free listening, curated playlists, and exclusive artist content.",
        link: "https://music.apple.com",
    },
    {
        title: "BandLab",
        description:
            "A social music creation platform that lets you record, mix, and collaborate with musicians anywhere in the world.",
        link: "https://www.bandlab.com",
    },
    {
        title: "Audius",
        description:
            "A decentralized music streaming platform built for artists to publish, share, and earn directly from their fans.",
        link: "https://audius.co",
    },
    {
        title: "BeatStars",
        description:
            "A marketplace where producers sell beats and instrumentals, and artists can find music to bring their projects to life.",
        link: "https://www.beatstars.com",
    },
    {
        title: "ReverbNation",
        description:
            "A platform that helps independent artists manage their careers with tools for promotion, distribution, and fan engagement.",
        link: "https://www.reverbnation.com",
    },
    {
        title: "Tidal",
        description:
            "A high-fidelity music streaming service delivering lossless audio and exclusive content from top artists.",
        link: "https://tidal.com",
    },
];


function UpcomingWebinars() {
    return (
        <div className="py-15 bg-gray-900">
            <div>
                <div className="text-center">
                    <h2 className="text-base text-purple-900 font-semibold tracking-wide ">FEATURED WEBINARS</h2>
                    <p className="mt-2 text-5xl leading-8 font-extrabold tracking-tight text-white mt-7 mb-5 ">Enhance Your Musical Journey</p>
                </div>
            </div>
            <div className="max-w-5xl mx-auto px-8">
                <HoverEffect items={musicData} />
            </div>

         <div className="mt-20 text-center text-white text-xl">
                <Link href={"/courses"}
                    className="px-4 py-2 rounded-3xl border-b-2 border-solid border-black text-white bg-purple-800 hover:bg-purple-900 transition duration-200">
                    View All Webinars
                </Link>
            </div>

        </div>
        
    )
}

export default UpcomingWebinars
