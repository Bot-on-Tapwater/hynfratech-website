import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <>
      <div className="flex w-full flex-col items-center justify-around gap-y-20 bg-white px-10 text-[var(--primary)] lg:flex-row lg:items-start lg:py-20">
        {/* First section */}
        <div className="hidden flex-col items-center gap-y-10 lg:flex">
          <div className="h-20 w-40 overflow-hidden rounded-lg lg:h-20 lg:w-60">
            <Image
              src="/images/logo-dark.png"
              alt="CapeAtlas Logo"
              width={200}
              height={0}
              className="h-full w-full object-cover hover:cursor-pointer"
            />
          </div>
          {/* <div className="flex h-10 w-20 overflow-hidden rounded-lg lg:h-10 lg:w-30">
            <Image
              src="/images/zigzag (2).png"
              alt="Right arrow"
              width={100}
              height={0}
              className="h-full w-full object-cover"
            />
          </div> */}
          <p className="max-w-xs text-center text-xl font-bold">
            Cape Atlas simplifies and secures your IT operations, so you can
            stay focused on expanding your business.
          </p>
        </div>
        {/* Second section */}
        <div className="my-2 hidden flex-col text-left lg:my-0 lg:flex">
          <p className="mb-5 text-2xl font-bold">Quick Links</p>
          <div className="ml-4 flex flex-col gap-y-2.5 font-medium">
            <Link
              href="/home"
              className="transition-all duration-200 ease-in-out hover:underline"
            >
              Home
            </Link>
            <Link href="/services" className="hover:underline">
              Services
            </Link>
            <Link href="/about" className="hover:underline">
              About
            </Link>
            <Link
              href="https://www.linkedin.com/company/cape-atlas-limited/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              News
            </Link>
            <Link href="/contact-us" className="hover:underline">
              Contact Us
            </Link>
            <Link href="/" className="hover:underline">
              Privacy
            </Link>
            <Link href="/" className="hover:underline">
              Terms & Conditions
            </Link>
          </div>
        </div>
        {/* Third Section */}
        <div className="my-2 flex flex-col items-center text-center lg:my-0 lg:items-start lg:text-left">
          <p className="mb-5 text-2xl font-bold">Contact Information</p>
          <div className="flex flex-col flex-wrap items-start gap-y-2.5 font-medium lg:ml-4">
            <Link
              href="https://wa.me/254735630665"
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
                <p>+254735630665</p>
              </div>
            </Link>
            <Link
              href="mailto:capeatlas24@gmail.com"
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
                <p>capeatlas24@gmail.com</p>
              </div>
            </Link>
            <Link
              href="https://www.linkedin.com/company/cape-atlas-limited/"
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
                <p>cape-atlas-limited</p>
              </div>
            </Link>
            <Link href="/contact-us">
              <button className="rounded-full bg-[var(--background)] px-10 py-3 text-white transition-all duration-1000 ease-in-out hover:scale-105 hover:cursor-pointer hover:border-2 hover:border-[var(--background)] hover:bg-white hover:text-[var(--background)]">
                Subscribe to our newsletter!
              </button>
            </Link>
          </div>
        </div>
      </div>
      <div className="flex h-12 w-full items-center justify-center bg-[var(--primary)]/100 font-extrabold">
        <span className="animate-bounce">
          © Cape Atlas 2025. All Rights Reserved.
        </span>
      </div>
    </>
  );
}
