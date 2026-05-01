import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Play, ArrowRight, Heart, Baby, Users, BookOpen, Star,
  CheckCircle, Mic, Calendar, Quote, ChevronDown, Layers
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { CourseCard } from '../components/ui/CourseCard';
import { ShareStoryForm } from '../components/story/ShareStoryForm';
import { supabase } from '../lib/supabase';
import { SiteRenderer } from '../core/sitebuilder/renderer';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

const testimonials = [
  {
    name: "Adaeze Okonkwo",
    role: "First-time Mom, Lagos",
    content: "Omugwo Academy changed everything for me. The blend of traditional wisdom with modern medical advice gave me confidence I never knew I needed.",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200",
    rating: 5,
  },
  {
    name: "Chukwuemeka Eze",
    role: "New Dad, Abuja",
    content: "As a father, I felt lost during my wife's postpartum period. The Dads Course equipped me with practical skills to support her meaningfully.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    rating: 5,
  },
  {
    name: "Folake Adeyemi",
    role: "Mom of 3, Ibadan",
    content: "Even after three children, I learned so much. The community support is incredible - it truly feels like having a village again.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    rating: 5,
  },
];

const journeyStages = [
  {
    stage: "01",
    title: "Labour & Delivery",
    description: "Discover the wonders of childbirth and make informed decisions about your birth plan, pain management, and medical support.",
    icon: Baby,
  },
  {
    stage: "02",
    title: "Post-Delivery Care",
    description: "Your comprehensive guide to a smooth and supportive transition to parenthood, focusing on recovery and emotional wellbeing.",
    icon: Heart,
  },
  {
    stage: "03",
    title: "Baby's First Year",
    description: "Navigate the beautiful challenges of your baby's growth, from breastfeeding and sleep patterns to developmental milestones.",
    icon: Users,
  },
];

const faqs = [
  {
    question: "What is Omugwo?",
    answer: "Omugwo is a time-honored Nigerian postnatal care practice where a mother or mother-in-law comes to help care for a new mother and baby. At Omugwo Academy, we've modernized this tradition into comprehensive digital education that blends cultural wisdom with evidence-based medical guidance."
  },
  {
    question: "Who are the courses designed for?",
    answer: "Our courses are designed for expecting mothers, new mothers, fathers/partners, grandmothers, and anyone involved in postnatal care. We have specific courses tailored for each role in the support system."
  },
  {
    question: "Is the content medically verified?",
    answer: "Yes, all our content is developed and reviewed by Dr. Megor Ikuenobe and a team of medical professionals including pediatricians, OB-GYNs, mental health specialists, and certified lactation consultants."
  },
  {
    question: "How long do I have access to the courses?",
    answer: "Once enrolled, you have lifetime access to the course content, including all future updates. You can learn at your own pace and revisit materials whenever needed."
  },
  {
    question: "Is there a community I can join?",
    answer: "Yes! Every course enrollment includes access to our private community where you can connect with other parents, share experiences, ask questions, and receive support from peers and experts."
  },
];

export const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);
  const [dynamicPage, setDynamicPage] = React.useState<any>(null);
  const [siteConfig, setSiteConfig] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [courses, setCourses] = React.useState<any[]>([]);
  const [learningPaths, setLearningPaths] = React.useState<any[]>([]);
  const [blogs, setBlogs] = React.useState<any[]>([]);
  const [checklistEmail, setChecklistEmail] = React.useState('');
  const [checklistSent, setChecklistSent] = React.useState(false);

  const handleChecklistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checklistEmail.trim()) return;
    // TODO: wire to Resend / mailing list. For now, optimistic UI.
    setChecklistSent(true);
    setChecklistEmail('');
  };

  React.useEffect(() => {
    const fetchHomeData = async () => {
      try {
        // Fetch site config
        const { data: config } = await supabase.from('site_config').select('*').single();
        
        // Fetch published homepage from site builder
        const { data: page } = await supabase
          .from('site_pages')
          .select('*')
          .eq('is_home_page', true)
          .eq('status', 'PUBLISHED')
          .maybeSingle();

        // Fetch published courses for the courses section
        const { data: coursesData } = await supabase
          .from('courses')
          .select('*')
          .eq('is_published', true)
          .eq('is_featured', true)
          .order('created_at', { ascending: false })
          .limit(3);

        // Fetch active learning paths
        const { data: lpData } = await supabase
          .from('learning_paths')
          .select('*, courses:learning_path_courses(course_id, sort_order, courses(*))')
          .eq('is_active', true)
          .order('sort_order', { ascending: true });

        if (config) setSiteConfig(config);
        if (page) setDynamicPage(page);
        if (coursesData) setCourses(coursesData);
        if (lpData) {
          // Transform for display
          const transformed = lpData.map(lp => ({
            id: lp.id,
            title: lp.title,
            description: lp.description,
            icon: lp.icon,
            courseCount: lp.courses?.length || 0,
            courses: (lp.courses || [])
              .sort((a: any, b: any) => a.sort_order - b.sort_order)
              .map((c: any) => c.courses)
          }));
          setLearningPaths(transformed);
        }

        // Fetch latest blogs
        const { data: blogData } = await supabase
          .from('blog_posts')
          .select('*, author:users(full_name)')
          .eq('status', 'published')
          .order('created_at', { ascending: false })
          .limit(3);
        
        if (blogData) setBlogs(blogData);
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchHomeData();

    const channel = supabase
      .channel('home_live_updates')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'site_pages' },
        (payload) => {
          const row: any = payload.new || payload.old;
          if (!row) return;
          if (row.is_home_page && row.status === 'PUBLISHED') {
            setDynamicPage(row);
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'site_config' },
        (payload) => {
          const row: any = payload.new || payload.old;
          if (!row) return;
          setSiteConfig(row);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-white"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" /></div>;
  }

  if (dynamicPage && dynamicPage.published_blocks && dynamicPage.published_blocks.length > 0) {
    return (
      <SiteRenderer
        blocks={dynamicPage.published_blocks}
        globalStyles={siteConfig?.global_styles}
      />
    );
  }

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=1920"
            alt="Mother and baby"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20">
          <motion.div
            className="max-w-2xl"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp}>
              <Badge className="mb-6">
                <Heart className="w-3 h-3 fill-current" />
                Omugwo Academy
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 text-gray-900 tracking-tight"
            >
              The <span className="text-primary-600">first 40 days</span> shape more than you think.{' '}
              
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed"
            >
              When a mother is supported well in the early weeks after birth, her recovery improves. Her baby’s development strengthens. Her family finds its footing.
Omugwo Academy helps you prepare for that season before it arrives.

            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link to="/courses">
                <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Explore Courses
                </Button>
              </Link>
              <Link to="/webinars/free-masterclass">
                <Button variant="secondary" size="lg" leftIcon={<Play className="w-5 h-5 fill-primary-600 text-primary-600" />}>
                  Watch Free Masterclass
                </Button>
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://ui-avatars.com/api/?name=Student${i}&background=random&size=100`}
                    alt="Student"
                    className="w-10 h-10 rounded-full border-2 border-white"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  <span className="font-bold text-gray-900">15,000+</span> families supported
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Welcome / Intro Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-8 text-gray-900 leading-tight">
              A structured, medically grounded system of care for new families.
            </h2>
            <div className="space-y-5 text-lg text-gray-600 leading-relaxed text-left md:text-center">
              <p>
                For generations, African families surrounded a new mother with a practice called Omugwo: a structured season of rest, nourishment, and support in the weeks after birth. That system worked because it understood something modern parenting culture often forgets.
              </p>
              <p>
                A mother cannot thrive on celebration alone. She needs preparation, presence, and care.
              </p>
              <p>
                Omugwo Academy brings that wisdom forward. Through courses, consultations, and resources grounded in both medical science and African tradition, we help mothers recover well, babies begin life securely, and families find their rhythm in the early weeks after birth.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Imagine 2 Weeks From Now Section */}
      <section className="py-20 md:py-28 bg-primary-50/40">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
              Two weeks from now, this could look very different.
            </h2>
          </motion.div>

          <ul className="space-y-5 max-w-2xl mx-auto">
            {[
              "You can read your baby's hunger, sleep, and distress cues without panic or guesswork.",
              'Your body is healing on schedule. You know what is normal and what to watch for.',
              'You have a simple feeding and sleep rhythm that works for your family.',
              'Your partner knows what you need without you having to explain it every time.',
              'You feel supported, not just survived.',
            ].map((point, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="flex items-start gap-4"
              >
                <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700 leading-relaxed">{point}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Problem-Solution Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="warning" className="mb-6">The Challenge</Badge>
              <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900 leading-tight">
                Why Postnatal Care in Africa Needs Modernization
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  The traditional "Omugwo" practice—where experienced mothers guide new parents—is
                  fading as families become more nuclear and geographically dispersed.
                </p>
                <p>
                  New mothers are left navigating postpartum challenges alone, often without access
                  to reliable information that respects their cultural context while meeting modern
                  medical standards.
                </p>
                <p className="font-semibold text-gray-900">
                  We're rebuilding the village—digitally.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary-100 rounded-[3rem] rotate-3 opacity-50" />
              <div className="relative rounded-[2.5rem] shadow-2xl overflow-hidden aspect-video md:aspect-[16/10] lg:h-[500px] w-full">
                <iframe
                  src="https://www.youtube.com/embed/wqfWgikUeFU"
                  title="Why Postnatal Care in Africa Needs Modernization"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-20 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900">
              Motherhood is a Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              And we're here to guide you through every stage with expert knowledge and compassionate support.
            </p>
          </motion.div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 hide-scrollbar">
            {journeyStages.map((stage, index) => (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="snap-center shrink-0 w-[85vw] md:w-auto"
              >
                <Card hover className="h-full p-8 text-left rounded-[2rem] border-gray-100 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110 z-0"></div>
                  <div className="relative z-10">
                    <Badge size="sm" className="mb-8 bg-gray-100 text-gray-600">Stage {stage.stage}</Badge>
                    <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6 text-primary-600">
                      <stage.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">{stage.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{stage.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Based Course Cards (Postpartum is not a solo journey) */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-16 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 text-gray-900 leading-tight">
              Postpartum is not a solo journey. Choose the path designed for your role.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                subtitle: 'HEALING & NEW RHYTHMS',
                title: 'For Moms',
                description:
                  "Your body has done something extraordinary. Now it needs time, structure, and support to recover. This course walks you through your physical healing, your emotional shifts, your breastfeeding journey, and how to establish a rhythm that works for you and your baby.",
                href: '/courses/moms-course',
                accent: 'from-rose-50 to-primary-50',
              },
              {
                subtitle: 'THE CONFIDENT PARTNER',
                title: 'For Dads',
                description:
                  "Most fathers want to help. Few know what that actually looks like in the first weeks. This course gives you clear, practical direction: what your partner is going through physically and emotionally, how to bond with your baby from the first day, and how to hold your home steady through the transition.",
                href: '/courses/dads-course',
                accent: 'from-blue-50 to-primary-50',
              },
              {
                subtitle: 'SUPPORT WITHOUT OVERWHELM',
                title: 'For Caregivers',
                description:
                  "Whether you are a grandmother, sister, aunt, or close friend, you are the village this family needs. This course shows you how to give support that truly helps: what the mother needs most, how to care for the baby, and how to keep the home stable without overstepping.",
                href: '/courses',
                accent: 'from-amber-50 to-primary-50',
                comingSoon: true,
              },
            ].map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className={`h-full p-8 bg-gradient-to-br ${card.accent} border-0 flex flex-col`}>
                  <p className="text-xs font-bold tracking-[0.2em] text-primary-700 uppercase mb-3">
                    {card.subtitle}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4">
                    {card.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-6 flex-1">
                    {card.description}
                  </p>
                  {card.comingSoon ? (
                    <Badge variant="warning" className="self-start">Coming Soon</Badge>
                  ) : (
                    <Link to={card.href} className="self-start">
                      <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                        Learn more
                      </Button>
                    </Link>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview Section */}
      <section className="py-20 md:py-32 bg-primary-50/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4">Our Programs</Badge>
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900">
              Featured Courses
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive courses designed by medical professionals, tailored for African families.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.length === 0 ? (
              <div className="col-span-full text-center py-12 text-gray-500 bg-white/50 rounded-[2rem] border-2 border-dashed border-gray-200">
                <p className="font-medium">New courses coming soon. Check back soon!</p>
              </div>
            ) : (
              courses.map((course, index) => (
                <CourseCard 
                  key={course.id}
                  id={course.id}
                  title={course.title}
                  description={course.description}
                  shortDescription={course.short_description || course.description}
                  image={course.thumbnail_url || "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800"}
                  price={course.price}
                  category={course.category}
                  rating={4.8}
                  students={Math.floor(Math.random() * 500) + 100}
                  instructor={{ name: 'Omugwo Academy', avatar: '' }}
                  index={index}
                />
              ))
            )}
          </div>

          <div className="text-center mt-12">
            <Link to="/courses">
              <Button variant="outline" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                View All Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
            >
              <div className="absolute -inset-4 bg-primary-100 rounded-[3rem] -rotate-3 opacity-50" />
              <img
                src="/images/team/founder.jpg"
                alt="Dr. Megor Ikuenobe"
                className="relative rounded-[2.5rem] shadow-2xl"
              />
              <div className="absolute -bottom-8 -right-8 bg-primary-600 text-white p-8 rounded-3xl shadow-xl max-w-xs">
                <Quote className="w-8 h-8 mb-4 opacity-50" />
                <p className="font-semibold italic">
                  "Every child deserves a promising start, and every mother deserves support."
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <Badge className="mb-6">Meet the Founder</Badge>
              <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900 leading-tight">
                A Personal Journey, A Global Mission
              </h2>
              <div className="space-y-4 text-gray-600 mb-8">
                <p>
                  <strong className="text-gray-900">Dr. Megor Ikuenobe</strong> is a distinguished
                  medical professional and early childhood development specialist on a mission to
                  provide every child in Africa with a promising start.
                </p>
                <p>
                  As the founder of Lead Oak Women and Children Foundation, she has been a relentless
                  advocate for education, healthcare, and empowerment in communities across Nigeria.
                </p>
                <p>
                  Omugwo Academy was born from her vision to digitize the traditional support system,
                  making expert postnatal guidance accessible to every African family.
                </p>
              </div>
              <Link to="/drmegor">
                <Button variant="outline" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Read Our Story
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* My Omugwo Story Section */}
      <section className="py-20 md:py-32 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <Badge className="mb-6 bg-primary-100 text-primary-700 hover:bg-primary-200">
                Featured Campaign
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black mb-8 text-gray-900 leading-tight">
                My <span className="text-primary-300">Omugwo</span> Story
              </h2>
              <div className="space-y-6 text-gray-600 mb-10 text-lg leading-relaxed">
                <p>
                  The "My Omugwo Story" campaign aims to highlight the transformative power of omugwo care by sharing real-life experiences of new moms, new dads, and close relatives who have benefited from this tradition. Through storytelling, we will showcase the diverse perspectives and profound impact of Omugwo on families worldwide.
                </p>
                <p>
                  Whether your journey was filled with challenges, triumphs, or a combination of both, we want to hear your story, the good, the bad and the ugly. We encourage you to embrace the opportunity to share your omugwo story and inspire others on their parenting journeys. Together we can celebrate the transformative power of Omugwo care.
                </p>
              </div>

              <div className="mb-8">
                <h3 className="font-bold text-primary-700 text-xl mb-6">How to Share Your Omugwo Story:</h3>
                <p className="text-gray-600 mb-6">We offer three convenient ways to share your omugwo story:</p>
                <ul className="space-y-4 mb-10">
                  {[
                    "Video Submission / walk in video recording",
                    "Podcast Feature",
                    "Written Article",
                    "Live videos"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-4 h-4 text-primary-600" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <ShareStoryForm
                  source="home_story_section"
                  triggerLabel="SHARE YOUR STORY"
                  triggerClassName="rounded-full px-8 bg-primary-300 hover:bg-primary-400 text-white border-0"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-1 lg:order-2 bg-primary-50 rounded-[2.5rem] p-4"
            >
              <div className="grid grid-cols-2 gap-4 h-full aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=400"
                  alt="Mother in hospital with baby"
                  className="w-full h-full object-cover rounded-3xl"
                />
                <img
                  src="https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=400"
                  alt="Mother resting with baby"
                  className="w-full h-full object-cover rounded-3xl"
                />
                <img
                  src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=400"
                  alt="Mother holding baby"
                  className="w-full h-full object-cover rounded-3xl"
                />
                <img
                  src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=400"
                  alt="Tired mother resting"
                  className="w-full h-full object-cover rounded-3xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="info" className="mb-4 bg-white/10 text-white">Testimonials</Badge>
            <h2 className="text-3xl md:text-5xl font-black mb-6">
              Trusted by Thousands of Families
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Real stories from real parents who transformed their postnatal experience with Omugwo Academy.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur rounded-3xl p-8 border border-white/10"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <Avatar src={testimonial.avatar} name={testimonial.name} size="lg" />
                  <div>
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Podcast Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary-50 via-white to-primary-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800"
                alt="Podcast Microphone"
                className="w-full h-auto aspect-square object-cover rounded-[2.5rem] shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-6 bg-transparent border border-gray-900 text-gray-900 px-4 py-1 uppercase tracking-widest text-xs font-bold rounded-full">
                -PODCAST-
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black mb-8 text-gray-900 leading-tight">
                Beyond Birth with Dr. Megor
              </h2>
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed mb-8">
                <p>
                  Join Dr. Megor as she delves into the depths of parenthood, exploring the joys, challenges, and transformative experiences that come with raising children. Each episode features insightful conversations with leading experts, experienced parents, and Dr. Megor herself, covering a wide range of topics relevant to new moms, new dads, and families. From navigating the first few weeks with a newborn to fostering a healthy and supportive family environment, Beyond Birth with Dr. Megor offers a wealth of knowledge, practical tips, and personal anecdotes to empower parents on their unique parenting paths.
                </p>
                <p>
                  Embrace the extraordinary journey of parenthood with Beyond Birth with Dr. Megor. Subscribe and Listen Today!
                </p>
              </div>
              <Button size="lg" className="rounded-full px-8 bg-[#b366ff] hover:bg-[#9933ff] text-white border-0 font-bold tracking-wider text-sm shadow-lg shadow-purple-500/30">
                VIEW MORE
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-16 flex flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900">
              Commonly Asked Questions
            </h2>
            <div className="w-24 h-1.5 bg-primary-600 rounded-full"></div>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className={`bg-white rounded-[2rem] border transition-colors ${openFaq === index ? 'border-primary-100 shadow-sm' : 'border-gray-100'}`}>
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 md:p-8 text-left"
                  >
                    <span className="font-bold text-gray-900 pr-4 text-lg">{faq.question}</span>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${openFaq === index ? 'bg-primary-600 text-white' : 'bg-white border border-gray-100 text-primary-300 shadow-sm'}`}>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </button>
                  {openFaq === index && (
                    <div className="px-6 md:px-8 pb-8 pt-0 text-gray-500 text-lg leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blogs Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <Badge className="mb-4">From Our Blog</Badge>
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">
                Insights & Wisdom for <span className="text-primary-600">Your Journey</span>
              </h2>
            </div>
            <Link to="/blog">
              <Button variant="outline" rightIcon={<ArrowRight className="w-5 h-5" />}>
                View All Articles
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogs.length === 0 ? (
              Array(3).fill(0).map((_, i) => (
                <div key={i} className="bg-gray-50 rounded-[2rem] aspect-[4/5] animate-pulse" />
              ))
            ) : (
              blogs.map((blog, index) => (
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={`/blog/${blog.slug}`}>
                    <Card hover className="h-full overflow-hidden rounded-[2rem] border-0 shadow-sm bg-white group flex flex-col">
                      <div className="aspect-[16/10] overflow-hidden relative">
                        <img 
                          src={blog.image || "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=800"} 
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-white/90 backdrop-blur-sm text-gray-900 border-0">{blog.category || 'Parenting'}</Badge>
                        </div>
                      </div>
                      <div className="p-8 flex-1 flex flex-col">
                        <div className="flex items-center gap-3 mb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                          <span>{new Date(blog.published_at || blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          <span className="w-1 h-1 rounded-full bg-gray-300" />
                          <span>{blog.author?.full_name || 'Omugwo Academy'}</span>
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-4 line-clamp-2 group-hover:text-primary-600 transition-colors leading-tight">
                          {blog.title}
                        </h3>
                        <p className="text-gray-500 text-sm line-clamp-2 mb-8 leading-relaxed">
                          {blog.description || (() => {
                            if (typeof blog.content !== 'object') return blog.content?.substring(0, 150).replace(/<[^>]*>/g, '') + '...';
                            const blocks = blog.content?.blocks || [];
                            const firstBlock = blocks.find((b: any) => b.type === 'paragraph' || b.type === 'text');
                            return (firstBlock?.content?.text || '').substring(0, 150) + '...';
                          })()}
                        </p>
                        <div className="mt-auto flex items-center gap-2 text-primary-600 font-black text-xs uppercase tracking-widest group-hover:gap-3 transition-all">
                          Read More <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Lead Magnet — Your First 40 Days Checklist */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-primary-50 to-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-6">Free Resource</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 text-gray-900 leading-tight">
              Your First 40 Days: A Preparation Checklist
            </h2>
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed mb-10">
              <p>
                Most families prepare carefully for labour and delivery. Very few prepare for what comes after. This checklist walks you through exactly what to have ready, who you need around you, and what to expect in the first six weeks — before your baby arrives.
              </p>
              <p>It is free. And it takes less than ten minutes to go through.</p>
            </div>

            {checklistSent ? (
              <Card className="p-8 bg-green-50 border-green-200 max-w-md mx-auto">
                <CheckCircle className="w-10 h-10 text-green-600 mx-auto mb-3" />
                <p className="text-green-900 font-semibold">Check your inbox — the checklist is on its way.</p>
              </Card>
            ) : (
              <form
                onSubmit={handleChecklistSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
              >
                <input
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  value={checklistEmail}
                  onChange={(e) => setChecklistEmail(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                />
                <Button type="submit" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Send me the checklist
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-32 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-black mb-6">
              Ready to Transform Your Postnatal Journey?
            </h2>
            <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
              Join thousands of African families who have discovered the power of informed,
              supported, and culturally relevant postnatal care.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/courses">
                <Button variant="secondary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Explore Courses
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-primary-600"
                  leftIcon={<Calendar className="w-5 h-5" />}
                >
                  Book Consultation
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
