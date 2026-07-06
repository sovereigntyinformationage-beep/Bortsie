import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-background");

  return (
    <section id="home" className="relative h-screen min-h-[700px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative container mx-auto px-4 h-full">
        <div className="grid md:grid-cols-2 h-full items-center">
          <div className="text-white space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Welcome to <br />
              <span className="text-primary">Bortsie Clinic</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-lg">
              A team of specialists will listen to your needs and evaluate your
              condition from every angle to make the very best plan for you.
            </p>
            <Button size="lg" asChild>
              <a href="#about">Find Out More</a>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 hidden md:block">
        <div className="container mx-auto px-4">
          <div className="bg-primary/80 backdrop-blur-sm text-primary-foreground p-6 rounded-t-lg max-w-md ml-auto">
            <h3 className="font-bold text-lg mb-2">
              Why Choose BORTSIE CLINIC?
            </h3>
            <p className="text-sm">
              Every aspect of your care is coordinated and teams of experts work
              together to provide exactly the care you need. What might take
              months elsewhere can often be done in days here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
