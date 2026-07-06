import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Contact() {
  const contactImage = PlaceHolderImages.find(
    (img) => img.id === "contact-illustration"
  );

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Contact Us</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Do you have a question? Something else? Feel free to contact us now.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-card p-8 rounded-lg shadow-lg">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fname">First Name</Label>
                  <Input id="fname" name="firstname" placeholder="Your name.." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lname">Last Name</Label>
                  <Input
                    id="lname"
                    name="lastname"
                    placeholder="Your last name.."
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Select name="country">
                  <SelectTrigger id="country">
                    <SelectValue placeholder="Select a country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Ghana">Ghana</SelectItem>
                    <SelectItem value="Nigeria">Nigeria</SelectItem>
                    <SelectItem value="Togo">Togo</SelectItem>
                    <SelectItem value="Benin">Benin</SelectItem>
                    <SelectItem value="Burkina Faso">Burkina Faso</SelectItem>
                    <SelectItem value="Sudan">Sudan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Textarea
                  id="subject"
                  name="subject"
                  placeholder="Write something.."
                  className="min-h-[120px]"
                />
              </div>
              <Button type="submit" className="w-full">
                Submit
              </Button>
            </form>
          </div>
          <div className="hidden md:block">
            {contactImage && (
              <Image
                src={contactImage.imageUrl}
                alt={contactImage.description}
                width={600}
                height={600}
                className="rounded-lg shadow-2xl mx-auto w-full object-cover aspect-square"
                data-ai-hint={contactImage.imageHint}
              />
            )}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center mb-6">Our Location</h3>
          <div className="rounded-lg overflow-hidden shadow-2xl">
            <iframe
              className="w-full h-[450px]"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.428133499105!2d-0.18956358888494957!3d5.653405995966687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9c7bc7d35967%3A0x6d23de113333e141!2sMadina%2C%20Accra%2C%20Ghana!5e0!3m2!1sen!2sus!4v1716312345678!5m2!1sen!2sus"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bortsie Clinic Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
