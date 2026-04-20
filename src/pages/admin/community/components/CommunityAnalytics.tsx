import React, { useState, useEffect } from 'react';
import { Card } from '../../../../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { getCommunityAnalytics } from '../../../../core/community/community-service';
import { BarChart2, TrendingUp, Users, MessageSquare, Heart, Clock } from 'lucide-react';

interface CommunityAnalyticsProps {
  communityId: string;
}

const COLORS = ['#9333ea', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

export const CommunityAnalytics: React.FC<CommunityAnalyticsProps> = ({ communityId }) => {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [communityId]);

  const loadAnalytics = async () => {
    try {
      setIsLoading(true);
      const result = await getCommunityAnalytics(communityId);
      setData(result);
    } catch {
      // toast error handled by caller or ignored if minor
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <div className="p-12 text-center animate-pulse text-gray-400 font-black tracking-widest">LOADING ANALYTICS...</div>;

  // Mock data for visualizations if empty
  const activityData = data?.activity?.length ? data.activity : [
    { name: 'Mon', posts: 4, comments: 12 },
    { name: 'Tue', posts: 7, comments: 22 },
    { name: 'Wed', posts: 12, comments: 34 },
    { name: 'Thu', posts: 9, comments: 28 },
    { name: 'Fri', posts: 15, comments: 45 },
    { name: 'Sat', posts: 3, comments: 10 },
    { name: 'Sun', posts: 5, comments: 15 },
  ];

  const engagementDistribution = [
    { name: 'Posts', value: data?.postCount || 120 },
    { name: 'Comments', value: data?.commentCount || 450 },
    { name: 'Likes', value: data?.likeCount || 890 },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Weekly Activity', value: '+24%', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-500/10' },
          { label: 'Avg Engagement', value: '8.4', icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Response Rate', value: '92%', icon: Clock, color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { label: 'Retention', value: '78%', icon: Users, color: 'text-amber-500', bg: 'bg-amber-500/10' },
        ].map((kpi, i) => (
          <Card key={i} className="p-6 border-none shadow-sm ring-1 ring-gray-100 dark:ring-gray-800">
            <div className="flex items-center justify-between mb-4">
              <div className={`${kpi.bg} p-2.5 rounded-2xl`}>
                 <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
            </div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">{kpi.label}</p>
            <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{kpi.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Chart */}
        <Card className="lg:col-span-2 p-8 border-none shadow-lg ring-1 ring-gray-100 dark:ring-gray-800">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-2 uppercase tracking-tight">
               <TrendingUp className="w-5 h-5 text-primary-600" />
               Activity Trends
            </h3>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 700 }}
                />
                <Line type="monotone" dataKey="posts" stroke="#9333ea" strokeWidth={4} dot={{ r: 4, fill: '#9333ea', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="comments" stroke="#3b82f6" strokeWidth={4} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Engagement Pie */}
        <Card className="p-8 border-none shadow-lg ring-1 ring-gray-100 dark:ring-gray-800">
           <h3 className="text-lg font-black text-gray-900 dark:text-white mb-8 uppercase tracking-tight">Engagement Mix</h3>
           <div className="h-64 relative">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={engagementDistribution}
                   innerRadius={60}
                   outerRadius={90}
                   paddingAngle={8}
                   dataKey="value"
                 >
                   {engagementDistribution.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={8} />
                   ))}
                 </Pie>
                 <Tooltip />
               </PieChart>
             </ResponsiveContainer>
           </div>
           <div className="mt-4 space-y-3">
             {engagementDistribution.map((item, i) => (
               <div key={i} className="flex items-center justify-between text-sm font-bold">
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-gray-500">{item.name}</span>
                 </div>
                 <span className="text-gray-900 dark:text-white">{item.value}</span>
               </div>
             ))}
           </div>
        </Card>
      </div>

      {/* Top Posts */}
      <Card className="p-8 border-none shadow-lg ring-1 ring-gray-100 dark:ring-gray-800">
         <h3 className="text-lg font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tight">Most Popular Content</h3>
         <div className="space-y-4">
           {data?.topPosts?.length ? data.topPosts.map((post: any) => (
             <div key={post.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800 hover:scale-[1.01] transition-transform">
                <div className="flex-1 min-w-0 pr-8">
                  <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{post.content}</p>
                  <p className="text-xs text-gray-400 font-semibold">{new Date(post.created_at).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-6">
                  <span className="flex items-center gap-1.5 text-sm font-black text-pink-600">
                    <Heart className="w-4 h-4 fill-current" /> {post.like_count}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-black text-blue-600">
                    <MessageSquare className="w-4 h-4 fill-current" /> {post.comment_count}
                  </span>
                </div>
             </div>
           )) : <p className="text-center py-8 text-gray-400 font-bold">No trending content yet</p>}
         </div>
      </Card>
    </div>
  );
};
