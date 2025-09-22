'use client';

// import react from "react";
import Image from 'next/image';
// import Link from "next/link";
import NavigationBar from '../components/home/NavigationBar';
import LearnMoreButton from '../components/home/LearnMoreButton';
// import ServiceItem from "../components/services/ServiceItem";
import ServiceCard from '../components/services/ServiceCard';
import InfoCard from '../components/services/InfoCard';
import Footer from '../components/home/Footer';

export default function ServicesPage() {
  return (
    <div className="flex flex-col items-center gap-y-0 bg-[var(--background)] font-sans text-white antialiased">
      <div className="sticky top-0 z-50 flex w-full justify-center bg-transparent py-2">
        {/* Navigation Bar */}
        <NavigationBar />
      </div>
      {/* Section One */}
      <div className="flex w-full flex-col items-center">
        {/* <NavigationBar /> */}
        <div className="flex w-full flex-col items-center justify-center gap-x-10 gap-y-20 pt-20 lg:flex-row lg:items-start">
          {/* Left side */}
          <div className="flex flex-col gap-y-10 px-10 lg:w-1/2 lg:items-start lg:pl-90">
            {/* Squiggly line image */}
            {/* <div className="h-10 w-20 overflow-hidden rounded-lg lg:h-20 lg:w-40">
              <Image
                src="/images/zigzag (2).png"
                alt="CapeAtlas Logo"
                width={150}
                height={0}
                className="h-full w-full object-cover"
              />
            </div> */}
            {/* Introductory Heading */}
            <div className="max-w-2xl text-2xl font-extrabold lg:text-start lg:text-5xl">
              OUR SERVICES
            </div>
            {/* Introductory Statement */}
            <div className="max-w-2xl text-start text-xl font-bold lg:text-xl">
              Let Cape Atlas manage your IT environment with clarity and care,
              freeing you to focus on what matters.
            </div>
            <LearnMoreButton href="/contact-us" text="WORK WITH US" />
          </div>
          {/* Right side */}
          <div className="flex flex-col lg:w-1/2">
            <ServiceCard
              image="/images/helpdesk.gif"
              heading="Help desk support"
              services={[
                'Email & Phone Support',
                'Remote & On-Site Support',
                'Self service tools and knowledgebase',
              ]}
            />
            <ServiceCard
              image="/images/cloud.gif"
              heading="Cloud services"
              services={[
                'Microsoft Partner',
                'Azure, Microsoft 365 and Microsoft Dynamics',
                'Cloud Storage solutions',
              ]}
            />
            <ServiceCard
              image="/images/view.gif"
              heading="24/7 monitoring"
              services={[
                'Around the clock monitoring for your IT resources',
                'Detailed reporting',
                'Automated updates outside of business hours',
              ]}
            />
            <ServiceCard
              image="/images/backup.gif"
              heading="Disaster recovery"
              services={[
                'Solutions for antimalware and backup & recovery',
                'Crisis Management',
                'Business Continuity',
                'Impact Assessment and Recovery',
              ]}
            />
            <ServiceCard
              image="/images/strategic-consulting.gif"
              heading="Consulting"
              services={[
                'Security Training',
                'Best Practices Training',
                'IT Solutions and Implementation',
                'Managed IT Services',
              ]}
            />
            <ServiceCard
              image="/images/phone.gif"
              heading="Telephony"
              services={[
                'VoIP Solutions',
                'Planning, implementation and support',
                'Provided by 8x8',
              ]}
            />
          </div>
        </div>
      </div>
      {/* Section Two */}
      <div
        className="items:start flex w-full flex-col flex-wrap justify-center gap-y-20 bg-cover px-5 pt-20 pb-20 lg:flex-row lg:items-center"
        style={{
          backgroundImage: "url('/images/black-370118_1280.png')",
        }}
      >
        <div className="flex flex-col items-start gap-y-10 lg:w-1/2 lg:pl-50">
          {/* Straight Line*/}
          <div className="w-20 border-2 border-[var(--secondary)]"></div>
          <div className="text-4xl font-extrabold">
            Smart. Simple. Scalable IT for Your Business.
          </div>
          {/* Service Cards #2 */}
          <div className="flex w-full flex-wrap justify-center gap-x-10 gap-y-10">
            <InfoCard
              image="/images/cooperation.png"
              title="Business-Oriented"
              description="At Cape Atlas, our team is dedicated to understanding your objectives and supporting your people — so you can achieve results faster and more efficiently."
            />
            <InfoCard
              image="/images/saving.png"
              title="Excellent Price-Quality Ratio"
              description="At Cape Atlas, we deliver enterprise-grade solutions at industry-standard rates — always working to provide the best value for your business."
            />
            <InfoCard
              image="/images/customer.png"
              title="Hyper-Focused on You"
              description="At Cape Atlas, we aim to exceed expectations every month by consistently delivering value, service, and results."
            />
            <InfoCard
              image="/images/instant-message.png"
              title="24/7 Support"
              description="At Cape Atlas, we prioritize your needs with urgency. Our team aims to respond to inquiries within an hour and resolve issues within 24 hours — because your business can't afford to wait."
            />
          </div>
        </div>
        <div className="flex justify-center">
          <div
            className="h-[455px] w-[350px] rounded-tl-3xl bg-cover bg-center transition-all duration-300 ease-in-out hover:-translate-y-5 hover:shadow-lg hover:shadow-white lg:h-[720px] lg:w-[550px]"
            style={{
              backgroundImage:
                "url('/images/pexels-divinetechygirl-1181324.jpg')",
            }}
          ></div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
