import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Stethoscope, Sparkles, Globe2, Calendar, FileText, Users } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { BackBreadcrumb } from '../components/ui/BackBreadcrumb';

/**
 * /service page — per CEO copy doc April 2026, Page 4.
 *
 * Note: durations and prices below are PSEUDO DATA per user's instruction
 * ("Create a pseudo data for the duration and prices until Dr Megor gives us
 * the actual information"). Replace with confirmed values when available.
 */

const PILLARS = [
  {
    icon: Stethoscope,
    title: 'Medical Insight',
    body:
      "As a physician, I work from a grounded understanding of what the postpartum body is doing and why. The hormonal shifts, the physical recovery, the risk signs, the normal range. My guidance is evidence-based, not anxiety-based.",
  },
  {
    icon: Sparkles,
    title: 'Early Childhood Development',
    body:
      "The first weeks of a baby's life are among the most consequential for their long-term development. I help families understand what is happening developmentally — and what the home environment, the quality of care, and the stability of the family all contribute to during this window.",
  },
  {
    icon: Globe2,
    title: 'African Postpartum Wisdom',
    body:
      'Omugwo is not nostalgia. It is a structured caregiving system that worked because it was built around the real needs of a postpartum mother. I help families understand what that system was actually doing — and how to recreate the substance of it in a modern context, wherever in the world they live.',
  },
];

const BOOK_URL = 'https://learn.omugwoacademy.com/orderform';

export const Service: React.FC = () => {
  return (
    <div className="pt-20 bg-white">
      <BackBreadcrumb fallbackHref="/" />

      {/* Hero — This is where we begin */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-primary-50/40 to-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-6">Consultations</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-8">
              This is where we begin.
            </h1>
            <div className="space-y-5 text-lg text-gray-700 leading-relaxed text-left md:text-center">
              <p>
                Some families arrive at pregnancy with a strong plan for labour and almost no plan for what comes after. Others have support on paper — family who will visit, a partner who is willing, a list of names to call — but no structure around what that support should actually look like when the baby is here and the exhaustion is real.
              </p>
              <p>
                The early weeks after birth are not the time to figure things out. They are the time to draw on the preparation you did before.
              </p>
              <p className="font-semibold text-gray-900">This is what working with Omugwo Academy is for.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6">
              Three perspectives. One coherent approach.
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Most postpartum resources come from one direction — clinical, cultural, or practical. Omugwo Academy draws from all three at once, because the real experience of the early weeks after birth requires all three.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full p-8">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6">
                    <pillar.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-4">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{pillar.body}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Card 1 */}
      <section className="py-16 md:py-24 bg-primary-50/40">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 md:p-12 bg-white border-0 shadow-lg">
              <Badge className="mb-4">Service 01</Badge>
              <h3 className="text-2xl md:text-4xl font-black text-gray-900 leading-tight mb-3">
                Pregnancy & Postpartum Consultation
              </h3>
              <p className="text-lg text-gray-600 italic mb-8">
                A private session to help you prepare for the transition before it arrives.
              </p>

              <div className="space-y-5 text-gray-700 leading-relaxed mb-8">
                <p>
                  We begin with a focused conversation about where you are: your pregnancy, your family structure, your environment, and your concerns. From there, we identify what preparation looks like for your specific situation.
                </p>
                <p>
                  You leave with a clear picture of what to expect in the early weeks, what to prepare before your baby arrives, and which resources inside Omugwo Academy are most relevant for your family.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <Calendar className="w-5 h-5 text-primary-600 mb-2" />
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Duration</p>
                  <p className="font-semibold text-gray-900">60 minutes via video</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <FileText className="w-5 h-5 text-primary-600 mb-2" />
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Deliverable</p>
                  <p className="font-semibold text-gray-900">Written summary + resource list</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <Users className="w-5 h-5 text-primary-600 mb-2" />
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Best for</p>
                  <p className="font-semibold text-gray-900">2nd / 3rd-trimester families</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-gray-100">
                <p className="text-2xl md:text-3xl font-black text-gray-900">
                  ₦75,000
                  <span className="text-sm font-normal text-gray-500 ml-2">(indicative)</span>
                </p>
                <a href={BOOK_URL} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                    Book a Consultation
                  </Button>
                </a>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Service Card 2 */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 md:p-12 bg-gradient-to-br from-primary-50 to-amber-50 border-0 shadow-lg">
              <Badge className="mb-4" variant="warning">Service 02 — Premium</Badge>
              <h3 className="text-2xl md:text-4xl font-black text-gray-900 leading-tight mb-3">
                Comprehensive Postpartum Preparation Plan
              </h3>
              <p className="text-lg text-gray-600 italic mb-8">
                A deeper engagement for families who want a clear, structured plan before the baby arrives.
              </p>

              <div className="space-y-5 text-gray-700 leading-relaxed mb-8">
                <p>
                  This is for the family that wants to go beyond a single session. Over several conversations, we build a full picture of your postpartum environment: your physical recovery needs, your newborn care plan, your support structures, your emotional readiness, and the practical arrangements your home needs before birth.
                </p>
                <p>
                  You finish with a written postpartum plan your whole family can reference. Not a list of aspirations. An actual plan, grounded in what you have, what you need, and what is realistic for your life.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-white/70 rounded-xl">
                  <Calendar className="w-5 h-5 text-primary-600 mb-2" />
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Duration</p>
                  <p className="font-semibold text-gray-900">3 × 60-min sessions over 4–6 weeks</p>
                </div>
                <div className="p-4 bg-white/70 rounded-xl">
                  <FileText className="w-5 h-5 text-primary-600 mb-2" />
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Deliverable</p>
                  <p className="font-semibold text-gray-900">Postpartum plan + caregiver guide</p>
                </div>
                <div className="p-4 bg-white/70 rounded-xl">
                  <Users className="w-5 h-5 text-primary-600 mb-2" />
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Best for</p>
                  <p className="font-semibold text-gray-900">First-time parents & relocations</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-primary-200/50">
                <p className="text-2xl md:text-3xl font-black text-gray-900">
                  ₦220,000
                  <span className="text-sm font-normal text-gray-500 ml-2">(indicative)</span>
                </p>
                <a href={BOOK_URL} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                    Book a Consultation
                  </Button>
                </a>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 md:py-28 bg-primary-600 text-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-8">
              Every family's starting point is different. The right place to begin is a conversation.
            </h2>
            <a href={BOOK_URL} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Book a Consultation
              </Button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Service;
