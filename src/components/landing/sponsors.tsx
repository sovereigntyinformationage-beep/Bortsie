import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const sponsorIds = ["sponsor-1", "sponsor-2", "sponsor-3", "sponsor-4"];

export function Sponsors() {
  const sponsors = sponsorIds
    .map((id) => PlaceHolderImages.find((img) => img.id === id))
    .filter(Boolean);

  return (
    <section className="py-12 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
          {sponsors.map(
            (sponsor) =>
              sponsor && (
                <Image
                  key={sponsor.id}
                  src={sponsor.imageUrl}
                  alt={sponsor.description}
                  width={120}
                  height={60}
                  className="opacity-60 hover:opacity-100 transition-opacity"
                  data-ai-hint={sponsor.imageHint}
                />
              )
          )}
        </div>
      </div>
    </section>
  );
}
