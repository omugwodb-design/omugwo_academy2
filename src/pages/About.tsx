import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { BackBreadcrumb } from '../components/ui/BackBreadcrumb';

/**
 * About page — full rebuild per CEO copy doc (April 2026).
 *
 * Structure:
 *   1. H1 Page heading
 *   2. Section 1: The Problem ("Something has changed.")
 *   3. Section 2: The Science
 *   4. Section 3: The Tradition
 *   5. Section 4: The Platform
 *   6. Section 5: Who This Is For
 *   7. Human Capital Callout block
 *   8. Mission statement
 *   9. Vision statement
 *  10. Page CTAs
 *
 * Per CEO instruction: prose throughout, no bullet lists.
 */

type NarrativeSection = {
  label: string;
  heading: string;
  paragraphs: string[];
};

const sections: NarrativeSection[] = [
  {
    label: 'What We Saw',
    heading: 'Something has changed.',
    paragraphs: [
      'Not long ago, a woman who had just given birth was not left to manage alone. She was surrounded. Her mother came. A sister arrived. The household adjusted around her. Meals appeared. Someone held the baby so she could sleep. The community understood, without anyone having to say it, that a new mother needed time, care, and presence.',
      'That structure has largely disappeared. Urbanisation, migration, demanding careers, and the geographic dispersal of families mean that many women today navigate the early weeks after birth in relative isolation. Their partners are present and willing. Their families mean well. But the structure — the organised, reliable system of care — is gone.',
      'The result is not a failure of love. It is a failure of preparation.',
    ],
  },
  {
    label: 'The Science',
    heading: 'The early weeks after birth are not a recovery period. They are a formation period.',
    paragraphs: [
      "Research consistently shows that what happens in the first weeks after birth has long-reaching effects — on a mother's physical and mental health, on the strength of the bond between parent and child, and on the neurological and emotional development of the baby.",
      "The postpartum period is when the foundations of attachment are laid. It is when a mother's hormonal system is reorganising, her body is healing from one of its most demanding physical events, and her sense of identity is undergoing a profound shift. It is also the window during which the support or absence of support makes the most measurable difference.",
      'When mothers are well-supported in this season, postpartum depression rates decline. Breastfeeding is more likely to succeed and to last. Babies develop more secure attachment patterns. Families stabilise faster. These are not soft, anecdotal outcomes. They are documented, reproducible, and significant.',
    ],
  },
  {
    label: 'The Wisdom We Recovered',
    heading: 'African families have understood this for generations.',
    paragraphs: [
      "In Igbo culture, and across many African communities, the early postpartum period has long been recognised as a distinct and sacred season. The practice known as Omugwo describes the system that surrounds it: a female elder — often the mother or mother-in-law — comes to stay. She takes charge of the household. She cooks the broths and soups that support the mother's healing. She bathes and tends to the baby. She stays close so that the new mother can rest.",
      'Omugwo is not sentiment. It is a structured caregiving system built on the understanding that a woman who has just given birth cannot and should not be expected to immediately resume the full weight of daily life. She needs to be held so that she can heal.',
      'Modern life has disrupted the structures that made Omugwo possible. Extended families no longer live in the same city. Mothers-in-law have their own professional lives. Maternity leave is short. The village has scattered.',
      'But the need the practice was meeting has not gone away. It has simply gone unmet.',
    ],
  },
  {
    label: 'The Platform',
    heading: 'Omugwo Academy is what we built in response.',
    paragraphs: [
      'It brings together three things that rarely sit in the same place: medical knowledge of maternal and infant health, early childhood development science, and the practical wisdom embedded in African postpartum traditions.',
      'Through self-paced courses designed for mothers, fathers, and caregivers; through private consultations; and through free resources spanning articles, a podcast, and guided tools, Omugwo Academy gives families what the traditional support system once provided — in a form that fits modern life.',
      'It is not a hospital. It is not a substitute for clinical care. It is not a wellness brand. It is a preparation and support system: clear, calm, culturally grounded, and medically sound.',
      'The goal is simple. Mothers who recover well. Babies who begin life securely. Fathers who show up with confidence. Families who find their rhythm in the early weeks, rather than surviving them.',
    ],
  },
  {
    label: 'Who We Serve',
    heading: 'If you are preparing to welcome a baby, this is for you.',
    paragraphs: [
      'Omugwo Academy is for the professional Nigerian mother who lives far from her family and knows that the support she had with her first child will not be there this time. It is for the couple in the diaspora who wants to prepare well and does not know where to begin. It is for the father who is present, willing, and completely uncertain about what his role looks like in the first weeks.',
      'It is for the grandmother or aunt who wants to be the village but has never been shown exactly what that looks like in a modern home. It is for anyone who believes that preparation is better than crisis, that information given at the right moment changes outcomes, and that the early weeks after birth deserve as much care and attention as the birth itself.',
      'Whatever your background, wherever you are in the world, and however many children you have had before — if a baby is coming, there is something here for you.',
    ],
  },
];

export const About: React.FC = () => {
  return (
    <div className="pt-20 bg-white">
      <BackBreadcrumb fallbackHref="/" />

      {/* H1 Page Heading */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-primary-50/50 to-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight"
          >
            About Omugwo Academy
          </motion.h1>
        </div>
      </section>

      {/* Narrative Sections */}
      {sections.map((section, idx) => (
        <section
          key={section.label}
          className={`py-16 md:py-24 ${idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}
        >
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs md:text-sm font-bold tracking-[0.2em] text-primary-700 uppercase mb-4">
                {section.label}
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-8">
                {section.heading}
              </h2>
              <div className="space-y-5 text-lg text-gray-700 leading-relaxed">
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Human Capital Callout */}
      <section className="py-16 md:py-24 bg-amber-50">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-l-4 border-amber-500 pl-6 md:pl-10"
          >
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 leading-tight">
              Postpartum care is not a luxury.
            </h3>
            <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
              It is the first human capital investment a family can make. When a mother is supported well in the early weeks after birth, her baby's neurological development, emotional security, and long-term health outcomes all improve. What happens in those weeks quietly shapes the kind of adults those children will become.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs md:text-sm font-bold tracking-[0.2em] text-primary-700 uppercase mb-4">
              Our Mission
            </p>
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium">
              We exist because too many mothers are navigating one of the most demanding seasons of human life with no structured support around them. Omugwo Academy provides what modern life has taken away: a clear, medically sound, culturally grounded system of care for the first weeks after birth and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 md:py-24 bg-primary-50/50">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs md:text-sm font-bold tracking-[0.2em] text-primary-700 uppercase mb-4">
              Our Vision
            </p>
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium">
              A generation of African children who begin life securely — because their mothers were supported, their fathers were ready, and their families knew what to do.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Page CTAs */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-2xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Link to="/courses">
              <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Explore our courses
              </Button>
            </Link>
            <div>
              <Link
                to="/drmegor"
                className="text-primary-700 underline underline-offset-4 hover:text-primary-800 transition-colors text-base"
              >
                Read Dr. Megor's story
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
