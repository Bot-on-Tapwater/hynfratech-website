import Image from 'next/image';

interface ServiceCardSectionProps {
  heading: string;
  subheading: string;
  services: string[];
}

const ServiceCardSection: React.FC<ServiceCardSectionProps> = ({
  heading,
  subheading,
  services,
}) => {
  return (
    <div className="mt-20 mb-20 flex w-full flex-col items-start justify-start gap-y-10">
      {/* Heading */}
      <div className="max-w-2xl text-center text-4xl font-extrabold text-[var(--secondary)] md:text-6xl">
        {heading}
      </div>
      {/* Subheading */}
      <div className="max-w-2xl text-start text-3xl font-bold">
        {subheading}
      </div>
      <div>
        {/* Set of checks and services offered */}
        <div className="flex flex-col gap-y-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex animate-bounce items-center gap-x-4 text-xl"
            >
              {/* Check Icon */}
              <Image
                src="/images/check.png"
                alt="Check Icon"
                width={50}
                height={0}
                className="object-cover"
              />
              {/* Text */}
              <div>{service}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Straight line */}
      <div className="mr-10 w-full border-1 border-[var(--foreground)]/20"></div>
    </div>
  );
};

export default ServiceCardSection;
