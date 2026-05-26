"use client";

import { motion } from "framer-motion";
import { Coffee, Heart, Users, Award } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Made with Love",
    description:
      "Every cup of tea and every dish we serve is prepared with genuine care and passion for quality.",
  },
  {
    icon: Coffee,
    title: "Quality First",
    description:
      "We source the finest tea leaves and coffee beans to ensure every sip is an experience.",
  },
  {
    icon: Users,
    title: "Community Hub",
    description:
      "More than a cafe — we're a gathering place for friends, families, and conversations.",
  },
  {
    icon: Award,
    title: "Consistent Excellence",
    description:
      "Our commitment to quality and service has made us a beloved spot in Jaranwala.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-16 lg:pb-20 overflow-hidden bg-espresso">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/95 to-espresso" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block text-xs tracking-[3px] uppercase text-caramel font-semibold mb-3">
              About Us
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-warm-white font-bold mb-4">
              Our Story
            </h1>
            <p className="text-warm-white/60 text-lg max-w-xl mx-auto">
              Discover the passion behind Jaranwala&apos;s favorite cafe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80"
                  alt="Cafe interior"
                  className="w-full h-80 lg:h-96 object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-5"
            >
              <h2 className="font-heading text-3xl sm:text-4xl text-coffee-dark font-bold">
                Where Every Sip Tells a Story
              </h2>
              <p className="text-coffee-mid/80 leading-relaxed">
                Mianwale Cafe was born from a simple vision — to create a warm,
                welcoming space in Jaranwala where people could enjoy authentic
                tea, coffee, and food without compromise.
              </p>
              <p className="text-coffee-mid/80 leading-relaxed">
                Located on West Canal Road, we&apos;ve grown from a small tea spot to
                a beloved local destination. Our secret? We treat every customer
                like family and put our heart into every item we serve.
              </p>
              <p className="text-coffee-mid/80 leading-relaxed">
                From our famous Special Doodh Patti to our rich Espresso, from
                crispy Chicken Burgers to refreshing Cold Brew — every item on
                our menu is crafted to bring a smile to your face.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block text-xs tracking-[3px] uppercase text-caramel font-semibold mb-3">
              What We Believe In
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-coffee-dark font-bold">
              Our Values
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-cream border border-foam rounded-2xl p-6 text-center hover:border-caramel/20 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-full bg-foam flex items-center justify-center mx-auto mb-4 group-hover:bg-caramel/10 transition-colors">
                  <value.icon className="w-7 h-7 text-caramel" />
                </div>
                <h3 className="font-heading text-lg font-bold text-coffee-dark mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-coffee-mid/80 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
