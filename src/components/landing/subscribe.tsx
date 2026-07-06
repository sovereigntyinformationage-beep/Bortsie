import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Subscribe() {
  return (
    <section
      id="subscribe"
      className="py-20 md:py-24 bg-primary text-primary-foreground"
    >
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            Subscribe to our Newsletter
          </h2>
          <p className="mt-2 opacity-80">
            Subscribe and make sure to never miss a thing about our new
            services and health tips.
          </p>
          <form className="mt-8 flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-primary-foreground/20 border-primary-foreground/30 placeholder:text-primary-foreground/60 text-primary-foreground focus:bg-background focus:text-foreground"
            />
            <Button
              type="submit"
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
