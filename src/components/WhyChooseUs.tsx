"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const MusicContent = [
    {
        title: "Collaborative Music Production",
        description:
            "Create music together in real time with your band, producers, or friends. Collaborate on beats, lyrics, and arrangements seamlessly. With our platform, teamwork in music becomes effortless and inspiring.",
        content: (
            <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--violet-500),var(--fuchsia-500))] text-white">
                <img src="https://wallpapers.com/images/hd/funny-anime-2560-x-1440-picture-5kj38ecdu1sbswvt.jpg" width={300}
                    height={300}
                    className="h-full w-full object-cover"
                     alt="anime" />
                   
            </div>
        ),
    },
    {
        title: "Real-time Audio Mixing",
        description:
            "Adjust levels, add effects, and tweak your sound in real time. See and hear every change instantly. No more sending endless versions back and forth — experience the power of synchronized music editing.",
        content: (
            <div className="flex h-full w-full items-center justify-center text-white">
                <img
                    src="https://wallpaperaccess.com/full/6913778.jpg"
                    width={300}
                    height={300}
                    className="h-full w-full object-cover"
                    alt="mixing console demo"
                />
            </div>
        ),
    },
    {
        title: "Version Control for Tracks",
        description:
            "Keep every mix, edit, and take safe with smart version control for your music. Revert, compare, or merge versions easily. Never lose your best take — every change is tracked and accessible.",
        content: (
            <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--amber-500),var(--rose-500))] text-white">
                Version Control for Tracks
            </div>
        ),
    },
    {
        title: "Discover and Share Music",
        description:
            "Connect with artists around the world. Share your creations, get feedback, and discover new genres. Build your fanbase and find inspiration from others in a vibrant community of musicians.",
        content: (
            <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--sky-500))] text-white">
                Discover and Share Music
            </div>
        ),
    },
    {
        title: "AI-Powered Sound Enhancement",
        description:
            "Elevate your tracks using AI mastering tools. Instantly balance audio, enhance vocals, and polish your final mix with studio-quality precision — all at the click of a button.",
        content: (
            <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--indigo-500),var(--purple-500))] text-white">
                AI-Powered Sound Enhancement
            </div>
        ),
    },
];

function WhyChooseUs() {
    return (
        <div className='text-black'>
           <StickyScroll contentClassName="" content={MusicContent}/>
        </div>
    )
}

export default WhyChooseUs
