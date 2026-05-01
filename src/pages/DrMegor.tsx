import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { BackBreadcrumb } from '../components/ui/BackBreadcrumb';

/**
 * Dr. Megor's founder page (/drmegor).
 *
 * Per CEO copy doc April 2026, Page 2 — Our Founder:
 *  - Replace opening (category label + new H2)
 *  - Keep the existing personal narrative body (preserved here from the legacy
 *    standalone domain, since the CEO instruction was "do not change the core
 *    narrative")
 *  - Replace the closing two paragraphs
 *  - Move Mark's Family testimonial above the CTA
 *  - Primary CTA: Book a Consultation → learn.omugwoacademy.com/orderform
 *  - Secondary text-link CTA → /courses
 */

const DR_MEGOR_PORTRAIT = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=900';
const DR_MEGOR_PORTRAIT_SECOND = 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=900';

export const DrMegor: React.FC = () => {
  return (
    <div className="pt-20 bg-white">
      <BackBreadcrumb fallbackHref="/about" fallbackLabel="Back to About" />

      {/* Opening — A Personal Story */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-primary-50/40 to-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="order-2 lg:order-1"
            >
              <p className="text-xs md:text-sm font-bold tracking-[0.2em] text-primary-700 uppercase mb-4">
                A Personal Story
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-8">
                I became a doctor before I became a mother. Only motherhood taught me what medicine could not.
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[3/4] max-w-md mx-auto">
                <img
                  src={DR_MEGOR_PORTRAIT}
                  alt="Dr. Megor Ikuenobe"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Personal narrative — preserved from existing /drmegor content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg text-gray-700 leading-relaxed"
          >
            <p>
              I still remember the moment my life changed. My first baby had just been born in the early hours of the morning. After the delivery I was moved to the ward, exhausted in a way only childbirth can produce. When they placed him in the small cot beside me, I should have slept. Instead, I just kept staring at him.
            </p>

            <p>
              A hospital cleaner passed by and noticed the look on my face. I remember asking her quietly, almost in disbelief, "This one came from me?" She smiled and said gently, "This is your first child. You will get used to it."
            </p>

            <p>
              But in that moment I knew something profound had happened. My world had shifted. The responsibility for another human life was suddenly real. Beautiful. Overwhelming. Sacred. Today, that moment sits quietly at the heart of the work I do.
            </p>
          </motion.div>
        </div>
      </section>

      {/* My Journey — image + continuing narrative */}
      <section className="py-16 md:py-24 bg-primary-50/30">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-black text-primary-700 text-center mb-16"
          >
            My journey
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[3/4] max-w-md mx-auto">
                <img
                  src={DR_MEGOR_PORTRAIT_SECOND}
                  alt="Dr. Megor Ikuenobe"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 text-lg text-gray-700 leading-relaxed"
            >
              <p>
                I trained as a medical doctor and went on to specialise in early childhood development. For years I worked closely with mothers, babies, and families across very different settings — clinics, hospitals, communities. I watched what helped them thrive and what left them struggling.
              </p>
              <p>
                When I had my own children, the gap between what we teach mothers in theory and what they actually need in practice became impossible to ignore. I had medical training, family support, and resources. I still felt the weight of those early weeks. I started asking what mothers without those advantages must be carrying.
              </p>
              <p>
                Omugwo Academy is the answer I built. It draws on the medicine I trained in, the early childhood development science I have spent my career inside, and the African postpartum tradition my grandmothers practiced without ever calling it a "system." It is the resource I wish I had been handed before my first baby came home.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Closing — replaces the original final two paragraphs */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg md:text-xl text-gray-800 leading-relaxed font-medium"
          >
            <p>
              Every society is ultimately built in the quiet spaces where mothers recover, babies are held, and families learn how to grow together.
            </p>
            <p>
              When we care well for a mother at the beginning, we are quietly building the future.
            </p>
            <p className="text-primary-700">That is what this work is for.</p>
          </motion.div>
        </div>
      </section>

      {/* Mark's Family Testimonial — moved here, ABOVE the CTAs */}
      <section className="py-16 md:py-24 bg-primary-50/40">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 md:p-12 text-center bg-white border-primary-100">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-primary-200 flex items-center justify-center">
                <span className="text-3xl text-primary-400">"</span>
              </div>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6 italic">
                Working with Dr. Megor helped us prepare for postpartum in a way we had never thought about before. Her guidance gave our family clarity, structure, and peace during the early weeks with our baby.
              </p>
              <p className="text-primary-600 font-bold text-lg" style={{ fontFamily: '"Brush Script MT", cursive' }}>
                The Mark's Family
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTAs */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-2xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <a
              href="https://learn.omugwoacademy.com/orderform"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Book a Consultation
              </Button>
            </a>
            <div className="pt-2">
              <Link
                to="/courses"
                className="text-base text-gray-700 underline underline-offset-4 hover:text-primary-700 transition-colors"
              >
                Not ready for a consultation? Explore the courses and free resources inside Omugwo Academy.
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DrMegor;
