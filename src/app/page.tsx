"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Coffee, UtensilsCrossed, MapPin, Star } from "lucide-react";
import Hero from "@/components/Hero";
import MenuCard from "@/components/MenuCard";
import ReviewCard from "@/components/ReviewCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { menu, testimonials, galleryPhotos } from "@/data/menu";

const features = [
  {
    icon: Coffee,
    title: "Premium Tea & Coffee",
    description: "From Kashmiri chai to espresso, every cup is crafted with care.",
  },
  {
    icon: UtensilsCrossed,
    title: "Delicious Fast Food",
    description: "Burgers, sandwiches, wraps & fries made fresh to order.",
  },
  {
    icon: Star,
    title: "Loved by Locals",
    description: "Rated 4.8/5 by our customers. Come see why Jaranwala loves us.",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Conveniently located on West Canal Road, near Haider Garden.",
  },
];

export default function HomePage() {
  const featuredItems = menu.flatMap((cat) => cat.items).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Features Section */}
      <section className="py-20 lg:py-28 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block text-xs tracking-[3px] uppercase text-caramel font-semibold mb-3">
              Why Choose Us
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-coffee-dark font-bold">
              The Perfect Spot in Jaranwala
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-cream border border-foam rounded-2xl p-6 hover:border-caramel/20 hover:shadow-lg hover:shadow-coffee-dark/5 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-foam flex items-center justify-center mb-4 group-hover:bg-caramel/10 transition-colors">
                  <feature.icon className="w-6 h-6 text-caramel" />
                </div>
                <h3 className="font-heading text-lg font-bold text-coffee-dark mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-coffee-mid/80 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
          >
            <div>
              <span className="inline-block text-xs tracking-[3px] uppercase text-caramel font-semibold mb-3">
                Our Menu
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-coffee-dark font-bold">
                Featured Items
              </h2>
            </div>
            <Link
              href="/menu"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-caramel hover:text-caramel-light transition-colors"
            >
              View Full Menu
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 bg-warm-white border border-foam rounded-2xl p-4">
            {featuredItems.map((item, i) => (
              <MenuCard key={item.name} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block text-xs tracking-[3px] uppercase text-caramel font-semibold mb-3">
              Testimonials
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-coffee-dark font-bold mb-4">
              What Our Customers Say
            </h2>
            <p className="text-coffee-mid/70 max-w-xl mx-auto">
              Don&apos;t take our word for it — here&apos;s what the people of Jaranwala
              have to say about us.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((review, i) => (
              <ReviewCard key={review.name} {...review} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Carousel */}
      <section className="py-20 lg:py-28 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block text-xs tracking-[3px] uppercase text-caramel font-semibold mb-3">
              Our Space
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-coffee-dark font-bold">
              A Glimpse Inside
            </h2>
            <p className="text-coffee-mid/70 max-w-xl mx-auto mt-3">
              Step into the warm and inviting atmosphere of Mianwale Cafe.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={16}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              pagination={{ clickable: true }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              loop
              className="!pb-12"
            >
              {galleryPhotos.map((photo, index) => (
                <SwiperSlide key={index}>
                  <div className="relative group rounded-2xl overflow-hidden aspect-[4/3]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <p className="absolute bottom-3 left-3 text-warm-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                      {photo.alt}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/95 via-espresso/90 to-espresso/95" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-warm-white font-bold mb-4">
              Ready to Visit?
            </h2>
            <p className="text-warm-white/60 text-lg mb-8 max-w-lg mx-auto">
              Come experience the best tea, coffee, and fast food in Jaranwala.
              We&apos;re open every day from 7 AM to 11 PM.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="bg-caramel hover:bg-caramel/90 text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg shadow-caramel/20 inline-flex items-center gap-2"
              >
                <MapPin className="w-4 h-4" />
                Find Us
              </Link>
              <Link
                href="/menu"
                className="border border-warm-white/30 text-warm-white hover:bg-white/10 px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300"
              >
                See Full Menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
