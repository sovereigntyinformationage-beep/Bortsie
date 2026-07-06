
import { Beaker, Ambulance, Baby, Stethoscope, Users, Scan, Building, Activity, Scissors } from "lucide-react";

const services = [
  {
    icon: Beaker,
    title: "Laboratory",
    description: "State-of-the-art laboratory facilities for accurate diagnostics.",
  },
  {
    icon: Ambulance,
    title: "Emergency Services",
    description: "24/7 emergency services with rapid response teams.",
  },
   {
    icon: Baby,
    title: "Obstetrics & Gynecology",
    description: "We offer antenatal and postnatal care, deliveries, and also see and manage basic gynecological conditions.",
  },
    {
    icon: Scissors,
    title: "General Surgery",
    description: "Expert surgical care for a wide range of conditions, ensuring patient safety and optimal outcomes.",
  },
  {
    icon: Stethoscope,
    title: "Pediatrics",
    description: "Comprehensive healthcare for infants, children, and adolescents, focusing on growth and development.",
  },
  {
    icon: Activity,
    title: "Internal Medicine",
    description: "Diagnosis and treatment of complex adult diseases, with a focus on holistic patient management.",
  },
  {
    icon: Users,
    title: "Public Health Services",
    description: "Promoting community wellness through preventative care, health education, and outreach programs.",
  },
  {
    icon: Scan,
    title: "Ultrasound Scans",
    description: "Advanced diagnostic imaging services to provide clear insights into your health.",
  },
  {
    icon: Building,
    title: "Out-Patient Department",
    description: "Accessible and efficient care for patients who do not require overnight hospital stays.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our Services & Experience
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Combining years of experience with cutting-edge technology to
            provide you with the best care.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="text-center p-8 bg-card rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="flex justify-center mb-4">
                <div className="bg-primary/10 p-4 rounded-full">
                  <service.icon className="h-10 w-10 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
