import Image from 'next/image';
import ServiceItem from './ServiceItem';

interface ServiceCardProps {
  heading: string; // The heading text for the card
  services: string[]; // An array of service items
  image: string;
}

export default function ServiceCard({
  heading,
  services,
  image,
}: ServiceCardProps) {
  return (
    <div className="m-10 flex flex-col items-center gap-x-5 rounded-2xl bg-[var(--foreground)] p-5 text-black transition-all duration-300 ease-in-out hover:cursor-pointer hover:shadow-[var(--foreground)] md:flex-row">
      <div className="w-[150px] md:w-[250px]">
        <Image
          src={image}
          alt="Helpdesk Icon"
          width={250}
          height={0}
          layout="responsive"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col items-center md:items-start">
        <div className="mb-10 max-w-2xl text-center text-2xl font-bold uppercase">
          {heading}
        </div>
        <div className="flex flex-col items-start gap-x-4 gap-y-5">
          {services.map((service, index) => (
            <ServiceItem key={index} text={service} />
          ))}
        </div>
      </div>
    </div>
  );
}
