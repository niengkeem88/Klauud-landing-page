"use client";

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

import innerImage from "@/assets/images/innerImage.webp";
import outerImage from "@/assets/images/outerImage.webp";
import shadowImage from "@/assets/images/shadowImage.webp";
import skyImage from "@/assets/images/skyImage.webp";
import cloudsImage from "@/assets/images/cloudsImage.webp";
import aboveImage from "@/assets/images/aboveImage.webp";
import klauudLogo from "@/assets/images/logo.svg";
import About from './About';
import Navbar from './Navbar';

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollHero = () => {
    const scopeRef = useRef(null);
    const mainContainer = useRef(null);
    const windowRef = useRef(null);
    const contentRef = useRef(null);
    const logoRef = useRef(null);
    const secondSectionRef = useRef(null);
    const cloudsRef = useRef(null);
    const revealRef = useRef(null);

    // Initial Reveal Effect: Logo shows instantly, rest follows after 1s
    useEffect(() => {
        const timer = setTimeout(() => {
            gsap.to(revealRef.current, {
                opacity: 1,
                duration: 1.5,
                ease: "power2.out"
            });
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: mainContainer.current,
                start: "top top",
                end: "+=250%",
                scrub: 1,
                pin: true,
                anticipatePin: 1,
            }
        });

        tl.to(windowRef.current, {
            scale: 5,
            rotation: 0.01,
            force3D: true,
            duration: 10,
            ease: "power2.in"
        }, 0)
            .to(contentRef.current, {
                scale: 5,
                opacity: 0,
                duration: 8,
                ease: "power2.in"
            }, 0)
            .to(".scroll-indicator", { opacity: 0, duration: 1 }, 0);

        const logoMoveFactor = window.innerWidth < 1024 ? 0.43 : 0.44;

        tl.to(logoRef.current, {
            y: -window.innerHeight * logoMoveFactor,
            scale: 0.6,
            duration: 8,
            ease: "power2.inOut"
        }, 1.5);

        tl.fromTo(secondSectionRef.current,
            {
                opacity: 0,
                y: 150,
                scale: 0.85,
                filter: "blur(10px)"
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                duration: 7,
                ease: "power3.out"
            },
            9
        );

        gsap.fromTo(
            cloudsRef.current,
            { xPercent: 0 },
            {
                xPercent: -50,
                duration: 30,
                repeat: -1,
                ease: "none",
            }
        );

    }, { scope: scopeRef });

    return (
        <div ref={scopeRef} className="relative">
            {/* 1. Logo and Navbar are visible instantly */}
            <Navbar />

            <div className="fixed inset-0 flex items-center justify-center z-[200] pointer-events-none">
                <div className="w-[200px] sm:w-[220px] lg:w-[250px]">
                    <Image
                        ref={logoRef}
                        src={klauudLogo}
                        alt="Klauud Logo"
                        className="w-full h-auto object-contain ml-1"
                        priority
                    />
                </div>
            </div>

            {/* 2. Content is hidden by default with inline style to prevent "sky flash" */}
            <div ref={revealRef} style={{ opacity: 0 }}>
                <div className="fixed inset-0 -z-50" style={{ transform: 'translate3d(0,0,0)' }}>
                    <Image
                        src={skyImage}
                        alt="sky"
                        fill
                        className="object-cover object-bottom"
                        priority
                        quality={100}
                        unoptimized
                    />
                </div>

                <div className="fixed inset-0 -z-40 overflow-hidden pointer-events-none">
                    <div
                        ref={cloudsRef}
                        className="absolute inset-0 h-full w-[1500%] sm:w-[500%]"
                        style={{
                            backgroundImage: `url(${cloudsImage.src})`,
                            backgroundSize: '50% 100%',
                            backgroundRepeat: 'repeat-x',
                            backgroundPosition: '0 0',
                        }}
                    />
                </div>

                <div
                    ref={mainContainer}
                    className="relative w-full h-screen overflow-hidden z-10"
                >
                    {/* Inner Image (the window/frame effect) */}
                    <div ref={windowRef} className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none will-change-transform" style={{ perspective: '1000px', backfaceVisibility: 'hidden' }}>
                        <Image
                            src={innerImage}
                            alt="Cloud Platform Window"
                            fill
                            className="object-contain sm:object-cover scale-100 sm:scale-[1.28]"
                            priority
                            quality={100}
                        />
                    </div>

                    {/* Outer Image */}
                    <div className="absolute inset-0 -z-10">
                        <Image
                            src={outerImage}
                            alt="Outer Frame"
                            fill
                            className="object-contain sm:object-cover scale-100 sm:scale-[1.28]"
                            priority
                            quality={100}
                        />
                    </div>

                    {/* Shadow Image */}
                    <div className="absolute inset-0 -z-20">
                        <Image
                            src={shadowImage}
                            alt="Shadow"
                            fill
                            className="object-contain sm:object-cover scale-100 sm:scale-[1.50]"
                            priority
                            quality={100}
                        />
                    </div>

                    {/* Above Image */}
                    <div className="absolute top-14.5 left-[38%] -z-40 w-[80%] h-auto">
                        <Image
                            src={aboveImage}
                            alt="Above Detail"
                            width={330}
                            height={200}
                            className="object-contain"
                            priority
                            quality={100}
                        />
                    </div>

                    {/* Hero Text Content */}
                    <div ref={contentRef} className="absolute inset-0 z-20 flex items-center justify-between px-20 text-white pointer-events-none">
                        {/* Left Section */}
                        <div className="flex-1 max-w-md">
                            <h1 className="text-4xl md:text-5xl lg:text-[66px] leading-6 sm:leading-10 md:leading-12 lg:leading-14 tracking-tight font-bold -mt-64 lg:-mt-0 -ml-10 sm:-ml-0 -mr-10 sm:-mt-40 lg:pt-10">
                                Cloud<br />infrastructure
                            </h1>
                            <div className="mt-20 space-y-4 lg:block hidden">
                                <h2 className="text-base sm:text-lg leading-5">
                                    Scale<br />
                                    without<br />
                                    limits
                                </h2>
                                <p>——</p>
                                <p className="text-xs regular font-semibold leading-4 text-white max-w-[300px]">
                                    Klauud delivers enterprise-grade cloud infrastructure designed for speed, reliability, and security.
                                </p>
                            </div>
                        </div>

                        {/* Right Section */}
                        <div className="flex-1 max-w-md flex flex-col items-end">
                            <h1 className="text-4xl md:text-5xl lg:text-[60px] font-bold leading-6 sm:leading-10 md:leading-12 lg:leading-14 text-right mt-96 sm:mt-0 mr-88 sm:mr-0 md:pt-60 lg:pt-20">
                                We are<br />the cloud
                            </h1>
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="scroll-indicator absolute bottom-20 right-20 z-20 text-white md:w-[30%] lg:w-[25%]">
                        <div className='flex items-center gap-20 justify-end'>
                            <button className="flex items-center gap-2 text-[9px] tracking-tight group pointer-events-auto cursor-pointer">
                                <div className='flex flex-col'>
                                    <ChevronDown size={16}/>
                                    <ChevronDown size={16} className='-mt-[11px]'/>
                                    <ChevronDown size={16} className='-mt-[11px]'/>
                                </div>
                                <span>SCROLL DOWN</span>
                            </button>
                            <button className="text-[9px] tracking-tight hover:opacity-80 transition-opacity pointer-events-auto cursor-pointer">
                                EXPLORE THE PLATFORM
                            </button>
                        </div>
                    </div>

                    {/* Second section overlay (revealed via GSAP) */}
                    <div ref={secondSectionRef} className="absolute inset-0 z-30 flex flex-col items-center justify-center text-left text-white px-4 sm:px-8 md:px-10 pointer-events-none opacity-0">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[45px] w-full sm:max-w-6xl leading-8 sm:leading-10 md:leading-12 lg:leading-14">
                            <span className="font-bold tracking-tight">Klauud®</span> is a cloud services platform powering over 5,000 deployments across 150+ regions. From startups to global enterprises, our infrastructure delivers performance, security, and scale — on demand.
                        </h2>
                    </div>
                </div>

                {/* About section */}
                <About />
            </div>
        </div>
    );
};

export default SmoothScrollHero;
