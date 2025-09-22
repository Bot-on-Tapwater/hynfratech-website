import Image from 'next/image';

interface ServiceItemProps {
  text: string; // The text to display next to the image
}

export default function ServiceItem({ text }: ServiceItemProps) {
  return (
    <div className="flex animate-bounce items-center gap-x-4 font-medium">
      <Image
        src="/images/check.png"
        alt="Check Icon"
        width={50}
        height={0}
        className="object-cover"
      />
      <div>{text}</div>
    </div>
  );
}
