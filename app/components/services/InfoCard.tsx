import Image from 'next/image';

interface InfoCardProps {
  image: string; // The image source
  title: string; // The title text
  description: string; // The description text
}

export default function InfoCard({ image, title, description }: InfoCardProps) {
  return (
    <div className="flex min-h-64 max-w-xs flex-col items-center gap-y-5 rounded-xl border-4 border-[var(--secondary)]/10 bg-indigo-700/10 p-2 text-center transition-all duration-300 ease-in-out hover:scale-105 hover:border-[var(--secondary)]">
      <div className="w-[64px]">
        <Image
          src={image}
          alt={title}
          width={250}
          height={0}
          layout="responsive"
          className="object-cover"
        />
      </div>
      <div className="font-extrabold">{title}</div>
      <div>{description}</div>
    </div>
  );
}
