import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function About() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === "about-clinic");

  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              More Information About Our Clinic
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              At Bortsie Clinic, you can find the most pleasant prices with
              special discounts. You choose the place, we will guide you all the
              way. Our team of dedicated professionals provides coordinated
              care, ensuring what might take months elsewhere can be achieved in
              days. We are committed to excellence and compassionate care for
              every patient.
            </p>
          </div>
          <div>
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={800}
                height={600}
                className="rounded-lg shadow-2xl mx-auto"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
