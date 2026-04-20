import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  MessageSquare, 
  Flag, 
  Settings, 
  BarChart2, 
  ShieldCheck, 
  TrendingUp, 
  Activity,
  AlertCircle
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { toast } from 'react-hot-toast';
import { getCommunities, createCommunity } from '../../core/community/community-service';
import { CommunityList } from './community/components/CommunityList';
import { CommunityDetail } from './community/components/CommunityDetail';
import { ModerationQueue } from './community/components/ModerationQueue';

export const AdminCommunity: React.FC = () => {
  const [communities, setCommunities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'communities' | 'moderation' | 'activity'>('communities');
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form state for creating community
  const [newCommName, setNewCommName] = useState('');
  const [newCommDesc, setNewCommDesc] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadCommunities();
  }, []);

  const loadCommunities = async () => {
    try {
      setIsLoading(true);
      const data = await getCommunities();
      setCommunities(data);
    } catch {
      toast.error('Failed to load communities');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateCommunity = async () => {
    if (!newCommName.trim()) {
      toast.error('Community name is required');
      return;
    }
    try {
      setIsSaving(true);
      const slug = newCommName.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
      await createCommunity({
        name: newCommName,
        slug,
        description: newCommDesc,
        status: 'active',
        access_type: 'open'
      });
      toast.success('Community created successfully');
      setShowCreateModal(false);
      setNewCommName('');
      setNewCommDesc('');
      loadCommunities();
    } catch {
      toast.error('Failed to create community');
    } finally {
      setIsSaving(false);
    }
  };

  const filteredCommunities = communities.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // If a community is selected, show the detail view
  if (selectedCommunityId) {
    return <CommunityDetail communityId={selectedCommunityId} onBack={() => setSelectedCommunityId(null)} />;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2">
            Community <span className="text-primary-600">Management</span>
          </h1>
          <p className="text-gray-500 font-bold text-lg">Scale engagement, moderate safe spaces, and track growth.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            className="h-12 px-6 rounded-2xl font-black text-xs uppercase tracking-widest"
            leftIcon={<BarChart2 className="w-4 h-4" />}
          >
            Global Analytics
          </Button>
          <Button 
            variant="primary" 
            className="h-12 px-8 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-primary-500/20"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setShowCreateModal(true)}
          >
            New Community
          </Button>
        </div>
      </div>

      {/* Global Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Members', value: communities.reduce((acc, c) => acc + (c.memberCount || 0), 0), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Posts', value: communities.reduce((acc, c) => acc + (c.postCount || 0), 0), icon: MessageSquare, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Active Communities', value: communities.filter(c => c.status === 'active').length, icon: ShieldCheck, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Pending Reports', value: '12', icon: Flag, color: 'text-red-600', bg: 'bg-red-50' },
        ].map((stat, i) => (
          <Card key={i} className="p-6 border-none shadow-sm ring-1 ring-gray-100 dark:ring-gray-800 hover:ring-primary-500/20 transition-all cursor-default">
             <div className="flex items-center justify-between mb-4">
               <div className={`${stat.bg} p-2 rounded-xl`}>
                 <stat.icon className={`w-5 h-5 ${stat.color}`} />
               </div>
               <Badge variant="secondary" className="bg-gray-50 text-[10px] font-black uppercase tracking-tighter">+4%</Badge>
             </div>
             <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
             <p className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 p-1.5 bg-gray-50 dark:bg-gray-900 rounded-2xl w-fit shadow-inner border border-gray-100 dark:border-gray-800">
           {[
             { id: 'communities', label: 'All Communities', icon: Globe },
             { id: 'moderation', label: 'Moderation Queue', icon: Flag },
             { id: 'activity', label: 'Global Feed', icon: Activity },
           ].map(tab => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id as any)}
               className={`flex items-center gap-2.5 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                 activeTab === tab.id 
                  ? 'bg-white dark:bg-gray-800 text-primary-600 shadow-sm' 
                  : 'text-gray-400 hover:text-gray-600'
               }`}
             >
               <tab.icon className="w-4 h-4" />
               {tab.label}
             </button>
           ))}
        </div>

        {activeTab === 'communities' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
               <div className="relative w-full md:w-96">
                 <Input 
                   placeholder="Filter communities..." 
                   value={searchQuery}
                   onChange={e => setSearchQuery(e.target.value)}
                   leftIcon={<Search className="w-4 h-4 text-gray-400" />}
                   className="h-12 rounded-2xl shadow-sm border-none ring-1 ring-gray-100 dark:ring-gray-800 focus:ring-primary-500/50"
                 />
               </div>
               <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-gray-400">Sort by: <span className="text-gray-900 dark:text-white">Most Active</span></span>
               </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1,2,3].map(i => <div key={i} className="h-64 rounded-3xl bg-gray-100 dark:bg-gray-800 animate-pulse" />)}
              </div>
            ) : filteredCommunities.length === 0 ? (
              <Card className="p-20 text-center border-none shadow-lg ring-1 ring-gray-100 dark:ring-gray-800">
                 <Globe className="w-16 h-16 text-gray-200 mx-auto mb-6" />
                 <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">No communities found</h3>
                 <p className="text-gray-500 font-medium mb-8">Start by creating your first community space.</p>
                 <Button onClick={() => setShowCreateModal(true)} variant="primary">Create Community</Button>
              </Card>
            ) : (
              <CommunityList 
                communities={filteredCommunities} 
                onOpen={(id) => setSelectedCommunityId(id)}
                onEdit={() => toast.error('Edit feature coming soon')}
                onViewAnalytics={(id) => {
                  setSelectedCommunityId(id); // For now, analytics is inside detail
                }}
              />
            )}
          </div>
        )}

        {activeTab === 'moderation' && <ModerationQueue />}
        
        {activeTab === 'activity' && (
          <Card className="p-20 text-center border-none shadow-lg ring-1 ring-gray-100 dark:ring-gray-800">
             <Activity className="w-16 h-16 text-gray-200 mx-auto mb-6" />
             <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Global Activity Feed</h3>
             <p className="text-gray-500 font-medium italic">Consolidated view of all community activity is currently being indexed...</p>
          </Card>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
           <Card className="w-full max-w-lg p-8 border-none shadow-2xl bg-white dark:bg-gray-900 rounded-3xl ring-1 ring-white/10 overflow-hidden">
              <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight mb-2">Launch New Community</h2>
              <p className="text-gray-500 font-medium mb-8">Create a dedicated space for your students to connect.</p>

              <div className="space-y-6">
                 <div>
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-2 px-1">Name</label>
                    <Input 
                      placeholder="e.g. Luxury Postpartum Circle" 
                      value={newCommName}
                      onChange={e => setNewCommName(e.target.value)}
                      className="h-12 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none ring-1 ring-gray-100 dark:ring-gray-700"
                    />
                 </div>
                 <div>
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-2 px-1">Description</label>
                    <textarea 
                      placeholder="What is the mission of this community?"
                      value={newCommDesc}
                      onChange={e => setNewCommDesc(e.target.value)}
                      className="w-full h-32 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none ring-1 ring-gray-100 dark:ring-gray-700 text-sm font-medium outline-none focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                    />
                 </div>

                 <div className="flex gap-4 pt-4">
                    <Button 
                      variant="outline" 
                      className="flex-1 h-12 rounded-2xl font-black tracking-widest uppercase text-xs"
                      onClick={() => setShowCreateModal(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      variant="primary" 
                      className="flex-1 h-12 rounded-2xl font-black tracking-widest uppercase text-xs shadow-lg shadow-primary-500/20"
                      onClick={handleCreateCommunity}
                      isLoading={isSaving}
                    >
                      Launch Community
                    </Button>
                 </div>
              </div>
           </Card>
        </div>
      )}
    </div>
  );
};
