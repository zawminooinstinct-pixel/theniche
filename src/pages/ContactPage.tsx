import { usePageTitle } from '@/hooks/usePageTitle';
import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  usePageTitle('Contact', 'Start a project with TheNiche — email, WhatsApp, or send a note directly.');
  return <ContactForm />;
}
