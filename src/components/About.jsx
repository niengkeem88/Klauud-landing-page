import { Globe } from 'lucide-react'
import React from 'react'

const About = () => {
    return (
        <div className="relative w-full min-h-screen">
            {/* Content Container */}
            <div className="relative px-4 sm:px-20 pt-20 pb-10 sm:pb-0 flex flex-col gap-10 lg:gap-0 lg:flex-row justify-between items-start">
                {/* Top Left - Logo and EST */}
                <div className='flex items-center gap-2 w-full lg:w-1/2'>
                    <Globe className="w-8 sm:w-10 h-8 sm:h-10 text-white" strokeWidth={1} />
                    <span className='italic text-white text-2xl sm:text-3xl'>Klauud</span>
                    <div className='flex flex-col pl-8'>
                        <p className='uppercase text-white text-[9px] tracking-tight'>cloud services</p>
                        <p className='text-white text-[9px] tracking-tight'>est. 2024</p>
                    </div>
                </div>

                {/* Content Grid - 2 rows, 2 columns */}
                <div className='grid grid-cols-2 gap-10 w-full lg:w-2/3 text-white pr-0 lg:pr-20'>
                    <div className='flex flex-col gap-4'>
                        <h1 className='text-base sm:text-xl tracking-tight'>Global Cloud Infrastructure</h1>
                        <span>——</span>
                        <p className='text-[10px]'>Deploy across our global network of data centers with zero friction. Klauud ensures low latency, high availability, and automatic failover — so your applications stay online, everywhere.</p>
                    </div>
                    <div className='flex flex-col gap-4'>
                        <h1 className='text-base sm:text-xl tracking-tight'>Scale Without Compromise</h1>
                        <span>——</span>
                        <p className='text-[10px]'>From startups to enterprises, our elastic infrastructure scales with your growth. Pay only for what you use, and never worry about capacity planning again. Klauud handles the complexity.</p>
                    </div>
                    <div className='flex flex-col gap-4'>
                        <h1 className='text-base sm:text-xl tracking-tight'>Enterprise-Grade Security</h1>
                        <span>——</span>
                        <p className='text-[10px]'>Your data is protected by end-to-end encryption, SOC 2 compliance, and zero-trust architecture. Klauud provides the security posture your business needs to operate with confidence in the cloud.</p>
                    </div>
                    <div className='flex flex-col gap-4'>
                        <h1 className='text-base sm:text-xl tracking-tight'>Seamless Developer Experience</h1>
                        <span>——</span>
                        <p className='text-[10px]'>Deploy in seconds with our CLI, API, and pre-configured templates. Klauud integrates with your existing CI/CD pipelines and supports all major frameworks. Built for developers who ship fast.</p>
                    </div>
                </div>

                {/* Bottom Right - Additional Info */}
                <div className='absolute bottom-8 right-4 sm:right-20 flex flex-col items-end gap-1'>
                    <p className='text-white/60 text-[9px] tracking-tight'>© 2024 Klauud Inc.</p>
                    <p className='text-white/60 text-[9px] tracking-tight'>All rights reserved.</p>
                </div>
            </div>
        </div>
    );
};

export default About;
