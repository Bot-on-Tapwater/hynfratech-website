interface InfoCardProps {
  image: string; // The background image for the icon
  title: string; // The title text
  description: string; // The description text
}

export default function InfoCard({ image, title, description }: InfoCardProps) {
  return (
    <div className="group flex h-90 w-60 flex-col items-center justify-center gap-y-5 rounded-2xl border-2 border-[var(--secondary)] bg-[var(--background)] p-5 text-center transition-all duration-300 ease-in-out hover:border-4 hover:border-[var(--primary)] hover:bg-[var(--foreground)] hover:text-[var(--background)]">
      <div
        className="h-16 w-16 bg-cover bg-center transition-all duration-1000 ease-in-out group-hover:scale-130"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      ></div>
      <div className="font-bold transition-all duration-1000 ease-in-out">
        {title}
      </div>
      <div className="font-medium">{description}</div>
    </div>
  );
}
