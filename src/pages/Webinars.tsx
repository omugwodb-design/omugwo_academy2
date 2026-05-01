import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import {
  Play, Calendar, Clock, Users, ArrowRight, Bell,
  CheckCircle, Star, Video, Mic
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Input } from '../components/ui/Input';
import { useWebinarData } from './webinars/useWebinarData';

function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-3">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="text-center">
          <div className="bg-white/10 backdrop-blur rounded-xl px-4 py-3 min-w-[60px]">
            <span className="text-2xl font-black">{value.toString().padStart(2, '0')}</span>
          </div>
          <span className="text-xs text-white/60 uppercase mt-1 block">{unit}</span>
        </div>
      ))}
    </div>
  );
}

export const Webinars: React.FC = () => {
  const navigate = useNavigate();
  const { webinars, isLoading, register, unregister, checkRegistration, user } = useWebinarData();
  const [email, setEmail] = useState('');
  const [registeredWebinars, setRegisteredWebinars] = useState<Set<string>>(new Set());

  // Categorize webinars
  // 'replay' is a past/recorded status — include it in pastWebinars so replays show in the Recorded Masterclasses section
  const PAST_STATUSES = ['completed', 'ended', 'past', 'replay'];
  const upcomingWebinars = webinars.filter(w => !PAST_STATUSES.includes(w.status));
  const pastWebinars = webinars.filter(w => PAST_STATUSES.includes(w.status));
  
  // Pick featured webinar: prioritize is_featured, then upcoming, then past
  const featuredWebinar = webinars.find(w => w.is_featured && w.status !== 'completed') || upcomingWebinars[0] || pastWebinars[0];

  // Resolve registrations
  useEffect(() => {
    if (!user) return;
    const resolveRegistrations = async () => {
      const registeredIds = new Set<string>();
      for (const w of webinars) {
        const isReg = await checkRegistration(w.id);
        if (isReg) registeredIds.add(w.id);
      }
      setRegisteredWebinars(registeredIds);
    };
    resolveRegistrations();
  }, [webinars, user, checkRegistration]);

  const handleRegister = async (webinarId: string) => {
    if (!user) {
      toast.error('Please login to register for webinars.');
      return;
    }

    try {
      if (registeredWebinars.has(webinarId)) {
        await unregister(webinarId);
        setRegisteredWebinars(prev => {
          const next = new Set(prev);
          next.delete(webinarId);
          return next;
        });
        toast.success("Successfully unregistered.");
      } else {
        const webinar = webinars.find(w => w.id === webinarId);
        if (webinar?.price > 0) {
          navigate(`/checkout?type=webinar&id=${webinarId}`);
          return;
        }

        await register(webinarId);
        setRegisteredWebinars(prev => {
          const next = new Set(prev);
          next.add(webinarId);
          return next;
        });
        toast.success("Successfully registered!");
      }
    } catch (err) {
      toast.error("An error occurred during registration.");
    }
  };

  if (isLoading) {
    return (
      <div className="pt-20 flex justify-center py-20">
        <div className="text-gray-500">Loading webinars...</div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Featured Webinar Hero */}
      {featuredWebinar ? (
        <section className="relative min-h-[70vh] flex items-center bg-gray-950 text-white overflow-hidden">
          {/* Enhanced Background with Parallax effect and better overlays */}
          <div className="absolute inset-0 z-0">
            <motion.img
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5 }}
              src={featuredWebinar.banner_url || featuredWebinar.thumbnail_url || "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1920"}
              alt=""
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 w-full">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <Badge className="bg-primary-600 text-white border-0 px-4 py-1 animate-pulse">
                    LIVE EVENT
                  </Badge>
                  {featuredWebinar.is_featured && (
                    <Badge variant="secondary" className="bg-amber-500/20 text-amber-500 border-amber-500/20">
                      <Star className="w-3 h-3 mr-1 fill-current" /> Admin Choice
                    </Badge>
                  )}
                </div>

                <h1 className="text-4xl md:text-6xl font-black mb-6 leading-[1.1] tracking-tight">
                  {featuredWebinar.title}
                </h1>
                
                <p className="text-xl text-gray-300 mb-8 leading-relaxed line-clamp-3 max-w-xl">
                  {featuredWebinar.description}
                </p>

                <div className="flex flex-wrap gap-6 mb-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-black tracking-widest">Date</p>
                      <p className="font-bold">
                        {new Date(featuredWebinar.scheduled_at || featuredWebinar.date).toLocaleDateString('en-US', {
                          month: 'long', day: 'numeric', year: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-black tracking-widest">Time</p>
                      <p className="font-bold">{featuredWebinar.time || '4:00 PM (GMT+1)'}</p>
                    </div>
                  </div>
                </div>

                {/* Speaker Info */}
                <div className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 w-fit mb-10">
                  <Avatar 
                    src={featuredWebinar.speakers?.[0]?.avatar_url} 
                    name={featuredWebinar.speakers?.[0]?.name || 'Omugwo Host'} 
                    size="lg" 
                  />
                  <div>
                    <p className="font-bold text-lg">{featuredWebinar.speakers?.[0]?.name || 'Expert Host'}</p>
                    <p className="text-sm text-primary-400 font-medium">{featuredWebinar.speakers?.[0]?.title || 'Maternal Health Specialist'}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  {registeredWebinars.has(featuredWebinar.id) ? (
                    <Button 
                      size="lg" 
                      className="bg-emerald-600 hover:bg-emerald-700 text-white min-w-[200px]"
                      leftIcon={<CheckCircle className="w-5 h-5" />}
                    >
                      Already Registered
                    </Button>
                  ) : (
                    <Button 
                      size="lg" 
                      onClick={() => handleRegister(featuredWebinar.id)}
                      className="bg-primary-600 hover:bg-primary-700 text-white px-10 shadow-xl shadow-primary-600/30 min-w-[200px]"
                      rightIcon={<ArrowRight className="w-5 h-5" />}
                    >
                      {featuredWebinar.price > 0 ? `Enroll for ₦${featuredWebinar.price.toLocaleString()}` : 'Secure Your Seat'}
                    </Button>
                  )}
                  {featuredWebinar.status === 'past' && featuredWebinar.video_url && (
                    <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 whitespace-nowrap">
                      Watch Replay
                    </Button>
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="hidden lg:block relative"
              >
                <div className="absolute -inset-4 bg-primary-600/20 rounded-[3rem] blur-2xl" />
                <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10">
                   <img 
                    src={featuredWebinar.thumbnail_url || featuredWebinar.banner_url || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"} 
                    className="w-full h-full object-cover"
                  />
                  {featuredWebinar.status !== 'past' && (
                    <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20">
                      <p className="text-sm font-black uppercase tracking-widest text-primary-300 mb-4">Countdown to Live</p>
                      <CountdownTimer targetDate={featuredWebinar.scheduled_at || `${featuredWebinar.date}T${featuredWebinar.time}`} />
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ) : (
        <section className="relative h-[60vh] flex items-center bg-gray-900 text-white">
          <div className="absolute inset-0">
             <img 
              src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1920" 
              className="w-full h-full object-cover opacity-30"
              alt=""
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 md:px-8">
            <Badge className="mb-4">Omugwo Academy Webinars</Badge>
            <h1 className="text-4xl md:text-7xl font-black mb-6">Expert-Led Learning,<br/><span className="text-primary-500">Live & Interactive.</span></h1>
            <p className="text-xl text-gray-400 max-w-2xl mb-8">
              Join our weekly live sessions with doctors, midwives, and parenting experts. Get your questions answered in real-time.
            </p>
            <Button size="lg" onClick={() => document.getElementById('upcoming')?.scrollIntoView({ behavior: 'smooth' })}>
              Browse All Webinars
            </Button>
          </div>
        </section>
      )}


      {/* Upcoming Webinars */}
      {upcomingWebinars.length > 1 && (
        <section id="upcoming-webinars" className="py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-gray-900">More Upcoming Webinars</h2>
              <Button
              variant="ghost"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => document.getElementById('upcoming-webinars')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Calendar
            </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingWebinars.slice(1).map((webinar, idx) => (
                <motion.div
                  key={webinar.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card hover padding="none" className="h-full flex flex-col">
                    <div className="relative group overflow-hidden">
                      <img
                        src={webinar.thumbnail_url || webinar.banner_url || "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=400"}
                        alt={webinar.title}
                        className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Link to={`/webinars/${webinar.slug}`}>
                           <Button size="sm" variant="secondary" className="scale-90 group-hover:scale-100 transition-transform">
                             Learn More
                           </Button>
                        </Link>
                      </div>
                      <Badge
                        className="absolute top-3 left-3"
                        variant={webinar.status === 'live' ? 'error' : (!webinar.price || webinar.price === 0 ? 'success' : 'default')}
                      >
                        {webinar.status === 'live' ? '🔴 LIVE' : (!webinar.price || webinar.price === 0 ? 'Free' : `₦${webinar.price?.toLocaleString()}`)}
                      </Badge>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <Calendar className="w-4 h-4" />
                        {(() => {
                          const d = new Date(webinar.scheduled_at || webinar.date);
                          return isNaN(d.getTime()) ? 'Date TBD' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                        })()} • {webinar.time || ''}
                      </div>
                      <h3 className="font-bold text-gray-900 mb-2">{webinar.title}</h3>
                      <p className="text-sm text-gray-600 mb-4 flex-1 line-clamp-3">{webinar.description}</p>

                      <div className="flex items-center gap-3 mb-4">
                        {webinar.speakers && webinar.speakers.length > 0 && (
                          <React.Fragment>
                            <Avatar src={webinar.speakers[0].avatar_url} name={webinar.speakers[0].name} size="sm" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">{webinar.speakers[0].name}</p>
                              <p className="text-xs text-gray-500">{webinar.speakers[0].title || 'Speaker'}</p>
                            </div>
                          </React.Fragment>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-sm text-gray-500">
                          <Users className="w-4 h-4 inline mr-1" />
                          {(webinar.registered || 0).toLocaleString()} registered
                        </span>
                        <div className="flex gap-2">
                           <Button
                            size="sm"
                            fullWidth
                            variant={registeredWebinars.has(webinar.id) ? 'outline' : 'primary'}
                            onClick={() => handleRegister(webinar.id)}
                          >
                            {registeredWebinars.has(webinar.id) ? (webinar.status === 'live' ? 'ENTER' : 'REGISTERED') : 'Register'}
                          </Button>
                          {registeredWebinars.has(webinar.id) && (
                            <Link to={`/webinars/${webinar.slug}`}>
                               <Button size="sm" variant="ghost" className="px-2"><ArrowRight className="w-4 h-4" /></Button>
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Past Webinars / Replays */}
      {pastWebinars.length > 0 && (
        <section className="py-20 bg-gray-50/50">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                 <h2 className="text-3xl font-black text-gray-900">Recorded Masterclasses</h2>
                 <p className="text-gray-500 mt-2">Missed a live session? Catch up on the replays anytime.</p>
              </div>
              <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Browse All Replays
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pastWebinars.map((webinar, idx) => (
                <motion.div
                  key={webinar.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <Card hover padding="none" className="group h-full flex flex-col overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300">
                    <Link to={`/webinars/${webinar.slug}`} className="relative block aspect-video overflow-hidden">
                      <img
                        src={webinar.thumbnail_url || webinar.banner_url || "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=600"}
                        alt={webinar.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-500">
                          <Play className="w-8 h-8 ml-1" fill="currentColor" />
                        </div>
                      </div>
                      <div className="absolute top-4 left-4">
                         <Badge className="bg-black/60 text-white backdrop-blur-md border-0 py-1.5 px-3">
                           <Clock className="w-3.5 h-3.5 mr-1.5" /> {webinar.duration_minutes || 60} min
                         </Badge>
                      </div>
                    </Link>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary-600 bg-primary-50 px-2 py-1 rounded">Past Event</span>
                        <span className="text-[10px] font-bold text-gray-400">{(webinar.registered * 3.5 || 240).toLocaleString()} Views</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                        {webinar.title}
                      </h3>
                      
                      <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                         <div className="flex items-center gap-2">
                           <Avatar src={webinar.speakers?.[0]?.avatar_url} name={webinar.speakers?.[0]?.name || 'Omugwo Host'} size="sm" />
                           <span className="text-sm font-semibold text-gray-700">{webinar.speakers?.[0]?.name || 'Host'}</span>
                         </div>
                         <Link to={`/webinars/${webinar.slug}`}>
                            <Button size="sm" variant="ghost" className="text-primary-600 font-bold hover:bg-primary-50 p-0 hover:px-4">
                              Watch Now 
                            </Button>
                         </Link>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <Video className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-black mb-4">Never Miss a Webinar</h2>
          <p className="text-primary-100 mb-8">
            Subscribe to get notified about upcoming live sessions, workshops, and Q&As.
          </p>
          <form className="flex gap-3 max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); toast.success('Subscribed successfully!'); setEmail(''); }}>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              required
            />
            <Button type="submit" variant="secondary" leftIcon={<Bell className="w-4 h-4" />}>
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};
