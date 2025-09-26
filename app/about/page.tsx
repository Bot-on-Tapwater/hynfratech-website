'use client';

import React from 'react';
import NavigationBar from '../components/home/NavigationBar';
import InfoCard from '../components/about/InfoCard';
import LearnMoreButton from '../components/home/LearnMoreButton';
import Footer from '../components/home/Footer';

export default function AboutUsPage() {
  return (
    <div className="mx-2 flex min-h-screen flex-col bg-[var(--background)] font-sans text-[var(--foreground)] antialiased md:mx-0">
      <div className="sticky top-0 z-50 flex w-full justify-center bg-transparent py-2">
        {/* Navigation Bar */}
        <NavigationBar />
      </div>
      {/* Section One */}
      <div
        className="relative flex min-h-200 flex-col items-center gap-y-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/pexels-pixabay-164357.jpg')",
        }}
      >
        {/* Black Tint */}
        <div className="absolute inset-0 bg-[var(--background)]/60"></div>
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-y-20 bg-cover bg-center pt-20">
          <div className="flex flex-col items-center gap-x-20 gap-y-20 lg:flex-row lg:items-start">
            {/* Intersecting Images */}
            <div className="flex items-center lg:relative">
              <div
                className="relative h-108 w-72 rounded-2xl bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/pexels-rebrand-cities-581004-1367269.jpg')",
                }}
              ></div>
              <div
                className="absolute top-96 left-16 hidden h-48 w-72 rounded-2xl bg-cover bg-center lg:block"
                style={{
                  backgroundImage: "url('/images/laptop-8499942_1280.jpg')",
                }}
              ></div>
            </div>
            {/* Right Side */}
            <div className="flex flex-col items-center gap-y-10 pb-20 text-center lg:ml-10 lg:items-start">
              {/* Squiggly Image */}
              {/* <div className="h-10 w-20 overflow-hidden rounded-lg md:h-20 md:w-40">
                <Image
                  src="/images/zigzag (2).png"
                  alt="CapeAtlas Logo"
                  width={150}
                  height={0}
                  className="h-full w-full object-cover"
                />
              </div> */}
              {/* Introductory Heading */}
              <div className="max-w-2xl text-2xl font-extrabold md:text-center md:text-5xl">
                ABOUT US
              </div>
              {/* Cards */}
              <div className="flex flex-col flex-wrap items-center gap-x-5 gap-y-5 lg:flex-row">
                <InfoCard
                  image="/images/leadership.png"
                  title="Industry Leaders"
                  description="With deep IT expertise, Hynfra Technologies is fully equipped to handle your technology needs — so you can focus on growing your business."
                />
                <InfoCard
                  image="/images/love.png"
                  title="Family First"
                  description="At Hynfra Technologies, we see ourselves as a true extension of your team — committed to your success, not just a service provider."
                />
                <InfoCard
                  image="/images/studying.png"
                  title="Love Learning"
                  description="We continuously stay ahead of industry trends and technology, ensuring you receive cutting-edge support and solutions."
                />
              </div>
              <div>
                Partner with Hynfra Technologies, and together we’ll drive your business
                success through smart, scalable technology.
              </div>
              <div>
                Our mission at Hynfra Technologies is to manage your IT seamlessly,
                freeing you to drive your business forward.
              </div>
              <LearnMoreButton href="/contact-us" text="WORK WITH US" />
            </div>
          </div>
        </div>
      </div>
      {/* Section Two */}
      <div
        className="flex flex-col gap-x-10 gap-y-10 bg-cover bg-center px-5 pt-20 pb-40 text-lg lg:flex-row lg:px-20"
        style={{
          backgroundImage: "url('/images/black-1072366_1280.jpg')",
        }}
      >
        {/* First Segment */}
        <div className="flex flex-col items-start justify-center gap-y-10 text-start lg:w-1/3">
          {/* Straight Line*/}
          <div className="w-20 border-2 border-[var(--secondary)]"></div>
          <div className="w-xs text-4xl font-extrabold">
            We understand the challenges businesses face in managing IT and
            navigating digital transformation.
          </div>
          <div>
            The pace of IT innovation has accelerated tremendously, especially
            over the last two years. Hynfra Technologies was built to guide your business
            through these changes, preventing problems before they occur — so
            you can concentrate on success, not maintenance.
          </div>
        </div>
        {/* Second Segment */}
        {/* Intersecting Images */}
        <div className="relative flex items-center justify-center lg:w-1/3">
          <div
            className="relative h-108 w-72 rounded-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/images/african-american-business-woman-working-computer-bar.jpg')",
            }}
          ></div>
          <div
            className="absolute top-60 left-72 hidden h-72 w-48 rounded-full bg-cover bg-center lg:block"
            style={{
              backgroundImage: "url('/images/cloud-services-1024x650.webp')",
            }}
          ></div>
        </div>
        {/* Third Segment */}
        <div className="flex flex-col justify-center gap-y-10 lg:w-1/3">
          <div>
            No matter your industry — dentistry, small business, healthcare,
            mental health, or nonprofits — Hynfra Technologies is here to simplify your
            IT, so you can keep taking care of the world.
          </div>
          <LearnMoreButton href="/contact-us" text="CONTACT US" />
        </div>
      </div>
      <Footer />
    </div>
  );
}
