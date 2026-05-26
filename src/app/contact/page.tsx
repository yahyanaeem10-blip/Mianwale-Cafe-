"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { cafeInfo } from "@/data/menu";

const contactDetails = [
  { icon: MapPin, label: "Address", value: cafeInfo.address },
  { icon: Phone, label: "Phone", value: cafeInfo.phone, href: `tel:${cafeInfo.phone}` },
  { icon: Mail, label: "Email", value: cafeInfo.email, href: `mailto:${cafeInfo.email}` },
  { icon: Clock, label: "Hours", value: cafeInfo.hours },
];

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-16 lg:pb-20 overflow-hidden bg-espresso">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/95 to-espresso" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block text-xs tracking-[3px] uppercase text-caramel font-semibold mb-3">
              Get in Touch
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-warm-white font-bold mb-4">
              Visit &amp; Contact
            </h1>
            <p className="text-warm-white/60 text-lg max-w-xl mx-auto">
              We&apos;d love to hear from you. Drop by, give us a call, or send us a message.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Left: Info + Map */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-warm-white border border-foam rounded-2xl p-6 space-y-5"
              >
                <h2 className="font-heading text-xl text-coffee-dark font-bold">
                  Contact Information
                </h2>
                {contactDetails.map((detail) => (
                  <div key={detail.label} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-foam flex items-center justify-center shrink-0 mt-0.5">
                      <detail.icon className="w-4.5 h-4.5 text-caramel" />
                    </div>
                    <div>
                      <p className="text-xs text-coffee-mid/60 uppercase tracking-wider font-medium">
                        {detail.label}
                      </p>
                      {"href" in detail && detail.href ? (
                        <a
                          href={detail.href}
                          className="text-sm text-coffee-dark hover:text-caramel transition-colors font-medium"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="text-sm text-coffee-dark font-medium">
                          {detail.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-warm-white border border-foam rounded-2xl overflow-hidden h-64 lg:h-80"
              >
                <iframe
                  src={cafeInfo.mapsUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="Mianwale Cafe Location"
                  className="w-full h-full"
                />
              </motion.div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-warm-white border border-foam rounded-2xl p-6 lg:p-8"
              >
                <h2 className="font-heading text-xl text-coffee-dark font-bold mb-1">
                  Send Us a Message
                </h2>
                <p className="text-sm text-coffee-mid/70 mb-6">
                  Have a question, feedback, or want to book an event? Drop us a
                  line and we&apos;ll get back to you.
                </p>
                <ContactForm />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
