'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function NavigationBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Close the menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex h-30 w-full max-w-4xl animate-none flex-row items-center justify-between rounded-full border-4 border-[var(--primary)]/50 bg-[var(--foreground)] transition-all duration-1000 ease-in-out lg:h-30">
      {/* Logo */}
      <Link href="/home">
        <Image
          src="/images/logo-dark.png"
          alt="CapeAtlas Logo"
          width={250}
          height={0}
          className="ml-8 rounded-full object-cover transition-transform duration-300 hover:scale-100 hover:animate-none hover:cursor-pointer hover:rounded-full"
        />
      </Link>
      <div className="hidden flex-row items-center justify-between text-sm md:flex">
        {/* Navigation Buttons */}
        <div className="flex flex-row gap-x-4">
          <Link href="/home">
            <button className="flex h-6 min-w-18 items-center justify-center rounded-lg bg-[var(--primary)]/100 p-2 font-bold text-[var(--foreground)] uppercase transition-colors duration-1000 ease-in-out hover:cursor-pointer hover:bg-transparent hover:text-[var(--background)]">
              Home
            </button>
          </Link>
          <Link href="/services">
            <button className="flex h-6 min-w-18 items-center justify-center rounded-lg bg-[var(--primary)]/100 p-2 font-bold text-[var(--foreground)] uppercase transition-colors duration-1000 ease-in-out hover:cursor-pointer hover:bg-transparent hover:text-[var(--background)]">
              Services
            </button>
          </Link>
          <Link href="/about">
            <button className="flex h-6 min-w-18 items-center justify-center rounded-lg bg-[var(--primary)]/100 p-2 font-bold text-[var(--foreground)] uppercase transition-colors duration-1000 ease-in-out hover:cursor-pointer hover:bg-transparent hover:text-[var(--background)]">
              About
            </button>
          </Link>
          <Link
            href="https://www.linkedin.com/company/hynfra-technologies-ltd"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="flex h-6 min-w-18 items-center justify-center rounded-lg bg-[var(--primary)]/100 p-2 font-bold text-[var(--foreground)] uppercase transition-colors duration-1000 ease-in-out hover:cursor-pointer hover:bg-transparent hover:text-[var(--background)]">
              News
            </button>
          </Link>
        </div>
        {/* Contact Us Button */}
        <Link href="/contact-us">
          <button className="mr-7 ml-7 flex h-14 min-w-40 items-center justify-center rounded-full bg-[var(--primary)]/100 text-[var(--foreground)] uppercase transition-transform duration-300 hover:scale-110 hover:animate-pulse hover:cursor-pointer">
            Contact Us
          </button>
        </Link>
      </div>
      {/* Hamburger Menu */}
      <div className="relative md:hidden" ref={menuRef}>
        <Image
          src="/images/stack.png"
          alt="Hamburger Menu logo"
          width={32}
          height={0}
          className="mr-8 cursor-pointer object-cover"
          onClick={() => setMenuOpen(!menuOpen)}
        />
        {menuOpen && (
          <div className="absolute right-0 z-11 mt-2 w-40 rounded-lg border border-gray-300 bg-[var(--foreground)] text-indigo-700 shadow-lg">
            <ul className="flex flex-col text-center">
              <li className="py-2 hover:bg-gray-100">
                <Link href="/home" className="text-[var(--background)]">
                  Home
                </Link>
              </li>
              <li className="py-2 hover:bg-gray-100">
                <Link href="/services" className="text-[var(--background)]">
                  Services
                </Link>
              </li>
              <li className="py-2 hover:bg-gray-100">
                <Link href="/about" className="text-[var(--background)]">
                  About
                </Link>
              </li>
              <li className="py-2 hover:bg-gray-100">
                <Link
                  href="https://www.linkedin.com/company/cape-atlas-limited/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--background)]"
                >
                  News
                </Link>
              </li>
              <li className="py-2 hover:bg-gray-100">
                <Link href="/contact-us" className="text-[var(--background)]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
