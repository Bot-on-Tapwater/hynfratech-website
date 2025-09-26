import Link from 'next/link';

interface LearnMoreButtonProps {
  href: string; // The link the button directs to
  text: string; // The text displayed in the button
}

export default function CustomButton({ href, text }: LearnMoreButtonProps) {
  return (
    <Link href={href} className="hover:animate-pulse">
      <button className="flex h-14 min-w-40 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--foreground)] uppercase transition-transform duration-300 hover:scale-110 hover:cursor-pointer">
        {text}
      </button>
    </Link>
  );
}
