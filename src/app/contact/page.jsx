import ContactForm from '@/components/contactForm'

export const metadata = {
  title: 'Contact Me',
  description: 'Get in touch with me',
}

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center dark:text-white">
        Contact Me
      </h1>
      <ContactForm />
    </div>
  )
}