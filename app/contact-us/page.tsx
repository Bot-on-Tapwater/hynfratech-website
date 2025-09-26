'use client';

import Link from 'next/link';
import Footer from '../components/home/Footer';
import NavigationBar from '../components/home/NavigationBar';
import Image from 'next/image';
import { useState } from 'react';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    company: '',
    email: '',
    help: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { fullName, phone, company, email, help } = formData;

    /* Construct the mailto link */
    const subject = encodeURIComponent(
      `Contact Form Submission from ${fullName}`,
    );
    const body = encodeURIComponent(
      `Full Name: ${fullName}\nPhone: ${phone}\nCompany: ${company}\nEmail: ${email}\n\nHow can we help?\n${help}`,
    );

    // /* Trigger the mailto link */
    // window.location.href = `mailto:sales@capeatlas.com?subject=${subject}&body=${body}`;
    /* Create a mailto link */
    const mailtoLink = `mailto:sales@hynfratech.com?subject=${subject}&body=${body}`;

    /* Create an invisible <a> element */
    const link = document.createElement('a');
    link.href = mailtoLink;
    link.target = `_blank`; /* Open in a new tab */
    link.click(); /* Programmatically click the link */

    // Clear the form after submission
    setFormData({
      fullName: '',
      phone: '',
      company: '',
      email: '',
      help: '',
    });
  };
  return (
    <div className="flex flex-col items-center">
      <div className="sticky top-0 z-50 flex w-full justify-center bg-transparent py-2">
        {/* Navigation Bar */}
        <NavigationBar />
      </div>
      {/* Only Section */}
      <div
        className="flex w-full flex-col items-center bg-cover bg-center pb-20"
        style={{
          backgroundImage: "url('/images/pexels-skylar-kang-6044198.jpg')",
        }}
      >
        {/* Items below NavBar */}
        <div className="flex w-full flex-col items-center gap-x-20 gap-y-20 pt-20 lg:flex-row">
          {/* left section */}

          <div className="flex flex-col items-center gap-y-10 text-[var(--foreground)] lg:w-1/2 lg:gap-y-20">
            {/* first card */}
            <div
              className="relative flex h-48 w-80 flex-col items-center justify-center gap-y-5 rounded-lg bg-cover bg-center p-2 transition-all duration-300 ease-in-out hover:-translate-y-5 hover:shadow-[var(--foreground)] lg:w-140"
              style={{
                backgroundImage:
                  "url('/images/pexels-divinetechygirl-1181359.jpg')",
              }}
            >
              {/* Black Tint */}
              <div className="absolute inset-0 rounded-lg bg-[var(--background)]/50"></div>
              {/* Content */}
              <div className="z-10 flex flex-col items-center justify-center gap-y-5 text-center">
                <div className="text-4xl font-extrabold">What we do Best</div>
                <div className="font-bold">
                  Your IT, simplified — empowering you to focus on your core
                  strengths.
                </div>
              </div>
            </div>
            {/* second card */}
            <div
              className="relative flex min-h-80 w-80 items-start justify-center gap-x-0 rounded-3xl border-4 border-[var(--secondary)]/50 bg-[var(--foreground)] bg-cover bg-center p-2 transition-all duration-300 ease-in-out hover:-translate-y-5 hover:border-[var(--primary)] lg:w-140 lg:flex-row"
              style={{
                backgroundImage: "url('/images/pexels-jeshoots-234527.jpg')",
              }}
            >
              {/* Black Tint */}
              <div className="absolute inset-0 rounded-lg bg-[var(--background)]/50 lg:bg-[var(--foreground)]/10"></div>
              {/* Content */}
              <div className="z-10 flex flex-col items-start justify-center gap-x-15 gap-y-10 p-5 lg:flex-row">
                {/* Contact Information */}
                <div className="my-2 flex flex-col items-start text-center lg:my-0 lg:text-left">
                  <p className="mb-5 text-2xl font-bold">Contact Information</p>
                  <div className="flex flex-col flex-wrap items-start gap-y-2.5 font-medium lg:ml-4">
                    <Link
                      href="https://wa.me/254703078000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-all duration-1000 ease-in-out hover:underline"
                    >
                      <div className="flex items-center gap-x-2">
                        <Image
                          src="/images/phone-call.png"
                          alt="Phone"
                          width={30}
                          height={0}
                        />
                        <p>+254 703 078 000</p>
                      </div>
                    </Link>
                    <Link
                      href="mailto:sales@hynfratech.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-all duration-1000 ease-in-out hover:underline"
                    >
                      <div className="flex items-center gap-x-2">
                        <Image
                          src="/images/email (1).png"
                          alt="Email"
                          width={30}
                          height={0}
                        />
                        <p>sales@hynfratech.com</p>
                      </div>
                    </Link>
                    <Link
                      href="https://www.linkedin.com/company/hynfra-technologies-ltd/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-all duration-1000 ease-in-out hover:underline"
                    >
                      <div className="flex items-center gap-x-2">
                        <Image
                          src="/images/linkedin.png"
                          alt="LinkedIn"
                          width={30}
                          height={0}
                        />
                        <p>Hynfra Technologies Ltd</p>
                      </div>
                    </Link>
                  </div>
                </div>
                {/* Opening Hours */}
                <div className="flex flex-col gap-y-5">
                  <div className="text-2xl font-bold">Opening Hours</div>
                  <div className="text-sm uppercase lg:ml-4">
                    mon-fri:8:00am - 5:00pm
                  </div>
                  <div className="text-sm uppercase lg:ml-4">
                    saturday:closed
                  </div>
                  <div className="text-sm uppercase lg:ml-4">sunday:closed</div>
                </div>
              </div>
            </div>
          </div>
          {/* right section */}
          <div className="w-full lg:w-1/2">
            {/* Form Section */}
            <form
              className="flex flex-col gap-y-5 text-[var(--foreground)] lg:w-3/4 lg:p-5"
              onSubmit={handleSubmit}
            >
              {/* Full Name */}
              <div className="flex flex-col gap-y-2">
                <label htmlFor="fullName">Full Name</label>
                <input
                  className="rounded-sm bg-[var(--foreground)]/20 p-1"
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-y-2">
                <label htmlFor="phone">Phone</label>
                <input
                  className="rounded-sm bg-[var(--foreground)]/20 p-1"
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter active phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Company */}
              <div className="flex flex-col gap-y-2">
                <label htmlFor="company">Company</label>
                <input
                  className="rounded-sm bg-[var(--foreground)]/20 p-1"
                  type="text"
                  id="company"
                  name="company"
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-y-2">
                <label htmlFor="email">Email</label>
                <input
                  className="rounded-sm bg-[var(--foreground)]/20 p-1"
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* How can we help? */}
              <div className="flex flex-col gap-y-2">
                <label htmlFor="help">How can we help?</label>
                <textarea
                  className="rounded-sm bg-[var(--foreground)]/20 p-1"
                  id="help"
                  name="help"
                  rows={4}
                  value={formData.help}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                className="rounded-2xl border-2 border-[var(--foreground)] bg-[var(--background)] p-2 font-extrabold hover:bg-[var(--foreground)] hover:text-[var(--background)] cursor-pointer"
                type="submit"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
