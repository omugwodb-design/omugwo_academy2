import React, { useState, useEffect } from 'react';
import { Card } from '../../../../components/ui/Card';
import { Button } from '../../../../components/ui/Button';
import { Badge } from '../../../../components/ui/Badge';
import { 
  Users, 
  MessageSquare, 
  Settings, 
  BarChart2, 
  Shield, 
  ArrowLeft, 
  ExternalLink, 
  Plus, 
  Globe, 
  Lock, 
  MoreVertical 
} from 'lucide-react';
import { getCommunity, getSpaces, Community } from '../../../../core/community/community-service';
import { MemberManager } from './MemberManager';
import { CommunityAnalytics } from './CommunityAnalytics';
import { ModerationQueue } from './ModerationQueue';
import { toast } from 'react-hot-toast';

interface CommunityDetailProps {
  communityId: string;
  onBack: () => void;
}

type TabType = 'overview' | 'members' | 'moderation' | 'spaces' | 'settings' | 'analytics';

export const CommunityDetail: React.FC<CommunityDetailProps> = ({ communityId, onBack }) => {
  const [community, setCommunity] = useState<any>(null);
  const [spaces, setSpaces] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  useEffect(() => {
    loadData();
  }, [communityId]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [commData, spacesData] = await Promise.all([
        getCommunity(communityId),
        getSpaces(communityId)
      ]);
      setCommunity(commData);
      setSpaces(spacesData);
    } catch {
      toast.error('Failed to load community details');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <div className="p-12 text-center animate-pulse text-gray-400 font-black tracking-widest">LOADING...</div>;

  const TabButton: React.FC<{ id: TabType; icon: any; label: string }> = ({ id, icon: Icon, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2.5 px-6 py-4 text-sm font-black uppercase tracking-widest transition-all border-b-4 ${
        activeTab === id 
          ? 'border-primary-600 text-primary-600 bg-primary-50/50' 
          : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-sm ring-1 ring-gray-100 dark:ring-gray-800 hover:bg-gray-50 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{community.name}</h1>
              <Badge variant={community.status === 'active' ? 'success' : 'secondary'}>{community.status}</Badge>
            </div>
            <p className="text-gray-500 font-semibold">{community.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            className="h-12 px-6 rounded-2xl font-black tracking-widest uppercase text-xs"
            leftIcon={<ExternalLink className="w-4 h-4" />}
            onClick={() => window.open(`/community/${community.id}`, '_blank')}
          >
            Visit Community
          </Button>
          <Button 
            variant="primary" 
            className="h-12 px-8 rounded-2xl font-black tracking-widest uppercase text-xs shadow-lg shadow-primary-500/20"
          >
            Manage Settings
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-3xl overflow-hidden px-2 shadow-sm ring-1 ring-gray-100 dark:ring-gray-800">
        <TabButton id="overview" icon={Shield} label="Overview" />
        <TabButton id="members" icon={Users} label="Members" />
        <TabButton id="spaces" icon={MessageSquare} label="Spaces" />
        <TabButton id="moderation" icon={BarChart2} label="Moderation" />
        <TabButton id="analytics" icon={BarChart2} label="Analytics" />
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className="lg:col-span-2 space-y-6">
                <Card className="p-8 border-none shadow-lg ring-1 ring-gray-100 dark:ring-gray-800">
                   <h3 className="text-xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tight">Access Control</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-6 rounded-3xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
                         <div className="flex items-center gap-3 mb-4">
                            <div className="p-2.5 bg-blue-100 text-blue-600 rounded-2xl">
                               <Globe className="w-5 h-5" />
                            </div>
                            <h4 className="font-black text-gray-900 dark:text-white uppercase tracking-wider">Access Type</h4>
                         </div>
                         <p className="text-2xl font-black text-gray-900 dark:text-white mb-2 capitalize">{community.access_type?.replace('_', ' ')}</p>
                         <p className="text-sm text-gray-500 font-semibold leading-relaxed">Anyone with an invitation or course access can join this community.</p>
                      </div>
                      <div className="p-6 rounded-3xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
                         <div className="flex items-center gap-3 mb-4">
                            <div className="p-2.5 bg-purple-100 text-purple-600 rounded-2xl">
                               <Lock className="w-5 h-5" />
                            </div>
                            <h4 className="font-black text-gray-900 dark:text-white uppercase tracking-wider">Linked Course</h4>
                         </div>
                         <p className="text-2xl font-black text-gray-900 dark:text-white mb-2 truncate">Postpartum Recovery</p>
                         <p className="text-sm text-gray-500 font-semibold">Automatically grants access to all enrolled students.</p>
                      </div>
                   </div>
                </Card>

                <Card className="p-8 border-none shadow-lg ring-1 ring-gray-100 dark:ring-gray-800">
                   <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Active Spaces</h3>
                      <Button size="sm" variant="outline" leftIcon={<Plus className="w-4 h-4" />}>Add Space</Button>
                   </div>
                   <div className="space-y-4">
                      {spaces.map(space => (
                        <div key={space.id} className="flex items-center justify-between p-5 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800 transition-all hover:ring-2 hover:ring-primary-500/10">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm" style={{ backgroundColor: space.color + '20' }}>
                                 <span role="img">{space.icon || '💬'}</span>
                              </div>
                              <div>
                                 <p className="font-black text-gray-900 dark:text-white text-lg tracking-tight">{space.name}</p>
                                 <p className="text-sm text-gray-500 font-medium">{space.memberCount} members • {space.postCount} posts</p>
                              </div>
                           </div>
                           <button className="p-2 hover:bg-white dark:hover:bg-gray-800 rounded-xl transition-all shadow-sm">
                              <MoreVertical className="w-5 h-5 text-gray-400" />
                           </button>
                        </div>
                      ))}
                   </div>
                </Card>
             </div>

             <div className="space-y-6">
                <Card className="p-8 border-none shadow-lg ring-1 ring-gray-100 dark:ring-gray-800 bg-gradient-to-br from-primary-600 to-indigo-700 text-white">
                   <h3 className="text-lg font-black uppercase tracking-widest mb-6 opacity-80">Quick Stats</h3>
                   <div className="space-y-6">
                      <div>
                         <p className="text-xs font-black uppercase tracking-widest opacity-60 mb-1">Engagement Rate</p>
                         <p className="text-4xl font-black tracking-tighter">12.8%</p>
                         <div className="mt-2 h-2 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-white w-[12.8%]" />
                         </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                         <div>
                            <p className="text-xs font-black uppercase tracking-widest opacity-60 mb-1">Active Now</p>
                            <p className="text-2xl font-black">42</p>
                         </div>
                         <div>
                            <p className="text-xs font-black uppercase tracking-widest opacity-60 mb-1">New Today</p>
                            <p className="text-2xl font-black">+8</p>
                         </div>
                      </div>
                   </div>
                </Card>
                
                <Card className="p-8 border-none shadow-lg ring-1 ring-gray-100 dark:ring-gray-800">
                   <h3 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-tight mb-6">Recent Activity</h3>
                   {/* Compact activity feed */}
                   <div className="space-y-4">
                      {[1,2,3].map(i => (
                        <div key={i} className="flex gap-4">
                           <div className="w-1 h-12 bg-primary-100 rounded-full" />
                           <div>
                              <p className="text-sm font-bold text-gray-900 dark:text-white">Admin added a new space</p>
                              <p className="text-xs text-gray-400">2 hours ago</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </Card>
             </div>
          </div>
        )}

        {activeTab === 'members' && <MemberManager communityId={communityId} />}
        {activeTab === 'analytics' && <CommunityAnalytics communityId={communityId} />}
        {activeTab === 'moderation' && <ModerationQueue communityId={communityId} />}
        {activeTab === 'spaces' && (
          <div className="p-12 text-center text-gray-400 font-bold uppercase tracking-widest">
            Detailed Space Management Coming Soon
          </div>
        )}
      </div>
    </div>
  );
};
