import { contacts } from "@/constants/index";
import ContactCard from "./ContactCard";
import Section from "./Section";
import { Mail } from "lucide-react";

const Contact = () => {
  return (
    <Section className="flex flex-col gap-6" id="contacts">
      <div className="flex flex-col gap-2">
        <h2 className="font-bold text-2xl font-mono flex items-center gap-2">
          <Mail className="size-6 text-primary" />
          Get In Touch
        </h2>
        <p className="text-muted-foreground text-sm">
          Feel free to reach out for professional opportunities, engineering collaborations, or inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {contacts.map((contact, index) => (
          <ContactCard key={index} {...contact} />
        ))}
      </div>
    </Section>
  );
};

export default Contact;
