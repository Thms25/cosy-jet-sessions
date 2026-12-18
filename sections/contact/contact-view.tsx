// Components
import Image from 'next/image'
import ContactForm from './contact-form'

// ----------------------------------------------------------------------

export default function ContactView() {
  return (
    <section className="contact-page">
      <div className="contact-card">
        <div className="contact-photo">
          <Image
            priority
            src="/images/lights.png"
            alt="Warm filament light bulbs glowing in the Cosy Jet Sessions studio"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="contact-panel">
          <p className="contact-eyebrow">Contact</p>
          <h1 className="font-title text-cjsWhite text-[clamp(2rem,3vw,2.75rem)] leading-[1.05] mb-6">
            Write to us
          </h1>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
