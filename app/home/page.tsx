'use client';

// import React, { useState, useEffect, useRef } from "react";
import React from 'react';
// import HeroSection from "@/app/components/home/HeroSection";
import Image from 'next/image';
import ServiceCardSection from '@/app/components/home/ServiceCardSection';
import Footer from '../components/home/Footer';
import NavigationBar from '../components/home/NavigationBar';
import LearnMoreButton from '../components/home/LearnMoreButton';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center bg-[var(--background)] font-sans text-[var(--foreground)] antialiased">
      <div className="sticky top-0 z-50 flex w-full justify-center bg-transparent py-2">
        {/* Navigation Bar */}
        <NavigationBar />
      </div>
      {/* First section of Home Page */}

      <div
        className="flex w-screen flex-col items-center gap-y-10 bg-contain bg-center pt-20 pb-20 lg:h-screen lg:gap-y-15"
        style={{
          backgroundImage: "url('/images/pexels-danielabsi-952670.jpg')",
        }}
      >
        {/* Introductory Heading */}
        <div className="max-w-2xl text-center text-4xl font-extrabold lg:text-6xl">
          <span className="text-[var(--secondary)]">Simplifying IT </span>
          <span>for Africa’s Growing Businesses</span>
        </div>
        {/* Squiggly line image */}
        {/* <div className="h-10 w-20 rounded-lg lg:h-15 lg:w-40">
          <Image
            src="/images/zigzag (2).png"
            alt="CapeAtlas Logo"
            width={200}
            height={0}
            className="h-full w-full animate-pulse object-cover"
          />
        </div> */}
        {/* Introductory Statement */}
        <div className="max-w-2xl text-center text-xl font-bold lg:text-2xl">
          Let Cape Atlas handle the complexities of IT while you focus on what
          matters most — growing your business.
        </div>
        {/* Learn More and Get in Touch Buttons */}
        <div className="flex flex-row gap-x-4 lg:gap-x-7">
          <LearnMoreButton href="/about" text="Learn More" />
          <Link href="/contact-us">
            <button className="flex h-14 min-w-40 items-center justify-center rounded-full border-2 border-[var(--primary)] bg-[var(--primary)]/25 text-white uppercase transition-transform duration-300 hover:scale-110 hover:animate-pulse hover:cursor-pointer">
              Get in Touch
            </button>
          </Link>
        </div>
      </div>
      {/* Second section of Home Page */}
      <div
        className="flex min-h-screen w-screen flex-col gap-x-10 gap-y-10 bg-cover bg-center lg:flex-row lg:gap-y-25"
        style={{
          backgroundImage: "url('/images/black-370118_1280.png')",
        }}
      >
        {/* Large Image */}
        <div
          className="min-h-screen w-full bg-cover bg-center lg:h-auto lg:w-1/2"
          style={{
            backgroundImage: "url('/images/pexels-pnw-prod-8276364.jpg')",
          }}
        ></div>
        {/* Services Offered */}
        <div className="w-full p-5 lg:w-1/2">
          <ServiceCardSection
            heading="01."
            subheading="SERVICE & SUPPORT"
            services={[
              'Helpdesk by Phone or Email',
              'Round the clock monitoring',
              'Proactive Maintenance',
              'Remote and On-Site Services',
            ]}
          />
          <ServiceCardSection
            heading="02."
            subheading="SECURITY & COMPLIANCE"
            services={[
              'Security & Antivirus',
              'HIPAA Compliance',
              'Disaster Recovery',
              'Security Training',
            ]}
          />
          <ServiceCardSection
            heading="03."
            subheading="CLOUD SERVICES"
            services={[
              'Microsoft Partner',
              'Cloud VoIP',
              'Cloud Computing',
              'Disaster Recovery & Cloud Storage',
            ]}
          />
        </div>
      </div>

      {/* Footer */}
      {/* flex flex-col lg:flex-row gap-y-10 items-center gap-x-20 lg:justify-around */}
      <Footer />
    </div>
  );
}

{
  /* Third section of Home Page */
}
<div className="mt-20 mb-20 flex flex-col gap-x-10 gap-y-10 px-5 text-center lg:flex-row">
  {/* Testimonials */}
  <div className="flex w-full flex-col gap-y-4 lg:w-1/2">
    <div className="text-2xl font-extrabold text-yellow-500">Testimonials</div>
    <div className="text-4xl font-extrabold">OUR CLIENTS SAY</div>
    {/* Slider */}
    <div className="flex flex-row">
      {/* Left Arrow */}
      <div className="hidden flex-shrink-0 lg:flex">
        <Image
          src="/images/next.png"
          alt="Left arrow"
          width={32}
          height={32}
          className="!h-[32px] !w-[32px] rotate-180"
        />
      </div>

      <div className="flex flex-col items-center gap-y-4">
        <div className="px-10">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo
          facilis autem vero quasi officiis sed. Corporis quam earum unde.
          Consequatur, deleniti? Labore quaerat odit recusandae temporibus quas
          incidunt doloremque necessitatibus?
        </div>
        <div className="text-xl font-bold">Brandon Munda</div>
        <div className="text-yellow-500">Bot Org Inc.</div>
        {/* Dot's showing selection */}
        <div className="flex items-center space-x-2">
          <div className="h-4 w-4 rounded-full bg-[var(--secondary)]"></div>
          <div className="h-4 w-4 rounded-full bg-[var(--primary)]"></div>
        </div>
      </div>
      {/* Right Arrow */}
      <div className="hidden flex-shrink-0 lg:flex">
        <Image
          src="/images/next.png"
          alt="Right arrow"
          width={32}
          height={32}
          className="!h-[32px] !w-[32px]"
        />
      </div>
    </div>
  </div>
  {/* Partners */}
  <div className="flex w-full flex-col gap-y-4 lg:w-1/2">
    <div className="text-2xl font-extrabold text-yellow-500">Partners</div>
    <div className="text-4xl font-extrabold">BRANDS WE TRUST</div>
    <div className="flex h-32 w-full flex-row items-center justify-center gap-x-4 overflow-hidden rounded-full bg-[var(--primary)]/20 lg:h-64 lg:flex-col lg:gap-y-2 xl:flex-row">
      <Image
        src="/images/logo.svg"
        alt="Right arrow"
        width={150}
        height={0}
        className="!w-[150] lg:!w-[300px]"
      />
      <Image
        src="/images/logo_LIQUID-2048x598.png"
        alt="Right arrow"
        width={100}
        // layout="intrinsic"
        height={29}
        className="!h-[29px] !w-[100px] lg:!h-[58px] lg:!w-[200px]"
      />
    </div>
  </div>
</div>;
