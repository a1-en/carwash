"use client";

import { motion } from "framer-motion";
import { Check, Shield, Zap, Star } from "lucide-react";

const services = [
  {
    name: "Express Wash",
    price: "25",
    description: "Quick exterior cleaning for cars on the go.",
    features: ["Exterior Wash", "Wheel Cleaning", "Tire Shine", "Hand Dry"],
    icon: Zap,
    popular: false,
    color: "blue"
  },
  {
    name: "Premium Shine",
    price: "45",
    description: "Our most popular package for a total refresh.",
    features: ["Everything in Express", "Interior Vacuum", "Dashboard Polish", "Window Cleaning", "Scent Treatment"],
    icon: Star,
    popular: true,
    color: "blue"
  },
  {
    name: "Ultimate Detailing",
    price: "85",
    description: "Deep cleaning and protection for showroom finish.",
    features: ["Everything in Premium", "Engine Bay Cleaning", "Leather Conditioning", "Paint Protection", "Iron Decontamination"],
    icon: Shield,
    popular: false,
    color: "purple"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Choose Your Service</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            From quick washes to deep detailing, we have a package that fits your needs and budget.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-8 rounded-3xl border ${service.popular ? 'border-blue-500 shadow-2xl shadow-blue-500/10' : 'border-slate-200 dark:border-slate-800'} flex flex-col`}
            >
              {service.popular && (
                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-6">
                <div className={`w-14 h-14 rounded-2xl ${service.popular ? 'bg-blue-600' : 'bg-slate-100 dark:bg-slate-800'} flex items-center justify-center mb-6`}>
                  <service.icon className={`w-7 h-7 ${service.popular ? 'text-white' : 'text-blue-600'}`} />
                </div>
                <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold">${service.price}</span>
                <span className="text-slate-500">/wash</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <div className="bg-green-500/10 p-0.5 rounded-full">
                      <Check className="w-3.5 h-3.5 text-green-500" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
                service.popular 
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/25' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}>
                Choose Package
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
