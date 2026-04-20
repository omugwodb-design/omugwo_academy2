import React from 'react';
import { Card } from '../../../../components/ui/Card';
import { Badge } from '../../../../components/ui/Badge';
import { Button } from '../../../../components/ui/Button';
import { Users, MessageSquare, MoreVertical, ExternalLink, Settings, BarChart2, Shield } from 'lucide-react';
import { Community } from '../../../../core/community/community-service';

interface CommunityListProps {
  communities: any[];
  onOpen: (id: string) => void;
  onEdit: (community: any) => void;
  onViewAnalytics: (id: string) => void;
}

export const CommunityList: React.FC<CommunityListProps> = ({ 
  communities, 
  onOpen, 
  onEdit, 
  onViewAnalytics 
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {communities.map((community) => (
        <Card key={community.id} className="p-0 overflow-hidden group border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900 ring-1 ring-gray-200 dark:ring-gray-800">
          {/* Banner */}
          <div className="h-24 bg-gradient-to-r from-primary-600 to-indigo-600 relative">
            {community.banner_url && (
              <img src={community.banner_url} alt="" className="w-full h-full object-cover opacity-60" />
            )}
            <div className="absolute top-4 right-4">
              <Badge variant={community.status === 'active' ? 'success' : 'secondary'} className="bg-white/20 backdrop-blur-md text-white border-none">
                {community.status}
              </Badge>
            </div>
          </div>

          <div className="p-6 pt-0 -mt-8 relative">
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 shadow-xl flex items-center justify-center text-3xl mb-4 border-2 border-white dark:border-gray-900 group-hover:scale-110 transition-transform duration-300">
              {community.icon ? <span>{community.icon}</span> : <Users className="w-8 h-8 text-primary-600" />}
            </div>

            <div className="space-y-1 mb-4">
              <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
                {community.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
                {community.description || 'No description provided.'}
              </p>
            </div>

            <div className="flex items-center gap-4 py-4 border-t border-b border-gray-100 dark:border-gray-800 mb-6">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Members</span>
                <span className="text-lg font-black text-gray-900 dark:text-white">{community.memberCount || 0}</span>
              </div>
              <div className="w-px h-8 bg-gray-100 dark:bg-gray-800" />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Posts</span>
                <span className="text-lg font-black text-gray-900 dark:text-white">{community.postCount || 0}</span>
              </div>
              <div className="w-px h-8 bg-gray-100 dark:bg-gray-800" />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Type</span>
                <Badge variant="info" className="mt-1">{community.access_type?.replace('_', ' ')}</Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button 
                variant="primary" 
                className="w-full h-11"
                leftIcon={<ExternalLink className="w-4 h-4" />}
                onClick={() => onOpen(community.id)}
              >
                Open
              </Button>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="flex-1 h-11 px-0 justify-center"
                  onClick={() => onEdit(community)}
                >
                  <Settings className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 h-11 px-0 justify-center"
                  onClick={() => onViewAnalytics(community.id)}
                >
                  <BarChart2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
