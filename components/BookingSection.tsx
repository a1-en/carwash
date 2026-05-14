"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Car, CreditCard, ChevronRight, CheckCircle2 } from "lucide-react";

const steps = ["Vehicle", "Schedule", "Payment"];

export default function BookingSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    vehicleType: "sedan",
    date: "",
    time: "",
  });

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  return (
    <section id="booking" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Book Your Wash</h2>
            <p className="text-slate-500">Quick 3-step booking process to get your car shining again.</p>
          </div>

          <div className="bg-white dark:bg-slate-950 rounded-[2.5rem] shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            {/* Progress Bar */}
            <div className="flex border-b border-slate-100 dark:border-slate-800">
              {steps.map((step, index) => (
                <div 
                  key={step} 
                  className={`flex-1 py-6 text-center text-sm font-bold flex items-center justify-center gap-2 border-r last:border-r-0 ${
                    currentStep >= index ? 'text-blue-600' : 'text-slate-400'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${
                    currentStep >= index ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}>
                    {currentStep > index ? <CheckCircle2 className="w-4 h-4" /> : index + 1}
                  </div>
                  {step}
                </div>
              ))}
            </div>

            <div className="p-8 md:p-12">
              <AnimatePresence mode="wait">
                {currentStep === 0 && (
                  <motion.div
                    key="step0"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <h3 className="text-2xl font-bold flex items-center gap-3">
                      <Car className="text-blue-600" /> Select Vehicle Type
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {["Sedan", "SUV", "Truck", "Luxury"].map((type) => (
                        <button
                          key={type}
                          onClick={() => setFormData({...formData, vehicleType: type.toLowerCase()})}
                          className={`p-6 rounded-3xl border-2 transition-all text-center ${
                            formData.vehicleType === type.toLowerCase() 
                            ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-500/5' 
                            : 'border-slate-100 dark:border-slate-800 hover:border-blue-200'
                          }`}
                        >
                          <div className="text-lg font-bold">{type}</div>
                          <div className="text-xs text-slate-500 mt-1">+$0.00</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid md:grid-cols-2 gap-12"
                  >
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold flex items-center gap-3">
                        <Calendar className="text-blue-600" /> Select Date
                      </h3>
                      <div className="grid grid-cols-4 gap-2">
                        {[15, 16, 17, 18, 19, 20, 21, 22].map((day) => (
                          <button
                            key={day}
                            onClick={() => setFormData({...formData, date: `May ${day}`})}
                            className={`p-4 rounded-2xl border transition-all text-center ${
                              formData.date === `May ${day}`
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            <div className="text-xs uppercase opacity-60">May</div>
                            <div className="text-lg font-bold">{day}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold flex items-center gap-3">
                        <Clock className="text-blue-600" /> Select Time
                      </h3>
                      <div className="grid grid-cols-3 gap-2">
                        {["09:00", "10:30", "12:00", "14:30", "16:00", "17:30"].map((time) => (
                          <button
                            key={time}
                            onClick={() => setFormData({...formData, time})}
                            className={`p-3 rounded-xl border transition-all text-center text-sm font-medium ${
                              formData.time === time
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <h3 className="text-2xl font-bold flex items-center gap-3">
                      <CreditCard className="text-blue-600" /> Payment Details
                    </h3>
                    <div className="space-y-4">
                      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                        <div className="flex justify-between mb-2">
                          <span className="text-slate-500">Service</span>
                          <span className="font-bold">Premium Shine</span>
                        </div>
                        <div className="flex justify-between mb-2">
                          <span className="text-slate-500">Vehicle</span>
                          <span className="font-bold uppercase">{formData.vehicleType}</span>
                        </div>
                        <div className="flex justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                          <span className="text-lg font-bold">Total</span>
                          <span className="text-2xl font-bold text-blue-600">$45.00</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-4">
                         <input type="text" placeholder="Cardholder Name" className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent focus:ring-2 focus:ring-blue-600 outline-none" />
                         <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="MM/YY" className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent focus:ring-2 focus:ring-blue-600 outline-none" />
                            <input type="text" placeholder="CVC" className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent focus:ring-2 focus:ring-blue-600 outline-none" />
                         </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-12 flex justify-between gap-4">
                <button 
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className={`px-8 py-4 rounded-2xl font-bold transition-all ${
                    currentStep === 0 ? 'opacity-0 pointer-events-none' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200'
                  }`}
                >
                  Back
                </button>
                <button 
                  onClick={nextStep}
                  className="px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 hover:scale-105 transition-all flex items-center gap-2 shadow-lg shadow-blue-500/25"
                >
                  {currentStep === steps.length - 1 ? 'Complete Booking' : 'Continue'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
