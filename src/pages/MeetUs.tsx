import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { BackBreadcrumb } from '../components/ui/BackBreadcrumb';

/**
 * /meet-us — per CEO copy doc April 2026, Page 8.
 * User chose Option B (Team page).
 *
 * Team member entries below are PSEUDO/PLACEHOLDER and should be replaced
 * with the real team list when provided by Dr. Megor. Dr. Megor's card links
 * to /drmegor for her full story (per the CEO note on Option B).
 */

type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo: string;
  href?: string;
};

const TEAM: TeamMember[] = [
  {
    name: 'Dr. Megor Ikuenobe',
    role: 'Founder · Maternal Health & Early Childhood Development',
    bio: 'A medical doctor and early childhood development specialist, Dr. Megor founded Omugwo Academy to bring medical accuracy, ECD science, and African postpartum tradition into the same room.',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    href: '/drmegor',
  },
  {
    name: 'Nurse Tolani Adewale',
    role: 'Postpartum Care Coordinator',
    bio: 'A registered nurse with over a decade of postnatal ward experience, Tolani brings the day-to-day clinical detail that makes our courses practical, not theoretical.',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71f1536785?auto=format&fit=crop&q=80&w=600',
  },
  {
    name: 'Dr. Amara Obi',
    role: 'Mental Health & PPD Specialist',
    bio: 'A clinical psychologist who has worked with postpartum mothers across Nigeria and the diaspora, Amara guides the platform’s approach to baby blues, postpartum depression, and emotional recovery.',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600',
  },
  {
    name: 'Chika Eze',
    role: 'Lactation Consultant',
    bio: 'IBCLC-certified lactation consultant who has supported thousands of families through breastfeeding challenges across cultural and clinical contexts.',
    photo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600',
  },
];

export const MeetUs: React.FC = () => {
  return (
    <div className="pt-20 bg-white">
      <BackBreadcrumb fallbackHref="/" />

      {/* Hero */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-primary-50/40 to-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-6">Meet Us</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-6">
              The People Behind Omugwo Academy
            </h1>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Omugwo Academy is built by people who believe that the early weeks after birth deserve as much care and attention as the birth itself. The team behind the platform brings together medical expertise, child development knowledge, and lived experience of the postpartum season.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {TEAM.map((member, idx) => {
              const cardInner = (
                <Card className="h-full p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:shadow-lg transition-shadow">
                  <div className="flex-shrink-0">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-32 h-32 md:w-40 md:h-40 rounded-2xl object-cover mx-auto md:mx-0"
                    />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-1">
                      {member.name}
                    </h3>
                    <p className="text-sm font-semibold text-primary-700 uppercase tracking-wider mb-3">
                      {member.role}
                    </p>
                    <p className="text-gray-700 leading-relaxed">{member.bio}</p>
                    {member.href && (
                      <p className="mt-4 text-sm font-semibold text-primary-700 inline-flex items-center gap-1 hover:gap-2 transition-all">
                        Read Dr. Megor's story <ArrowRight className="w-4 h-4" />
                      </p>
                    )}
                  </div>
                </Card>
              );

              return (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                >
                  {member.href ? (
                    <Link to={member.href} className="block h-full">
                      {cardInner}
                    </Link>
                  ) : (
                    cardInner
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary-50/40">
        <div className="max-w-2xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-6 leading-tight">
              Want to work with us?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Browse our courses or get in touch — we read every message.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/courses">
                <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Explore courses
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Contact us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default MeetUs;
