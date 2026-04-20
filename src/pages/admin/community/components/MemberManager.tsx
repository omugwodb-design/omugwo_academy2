import React, { useState, useEffect } from 'react';
import { Card } from '../../../../components/ui/Card';
import { Button } from '../../../../components/ui/Button';
import { Input } from '../../../../components/ui/Input';
import { Badge } from '../../../../components/ui/Badge';
import { Search, UserMinus, Shield, Ban, CheckCircle, MoreVertical, Mail, Calendar } from 'lucide-react';
import { getCommunityMembers, updateMemberRole, banMember } from '../../../../core/community/community-service';
import { toast } from 'react-hot-toast';

interface MemberManagerProps {
  communityId: string;
}

export const MemberManager: React.FC<MemberManagerProps> = ({ communityId }) => {
  const [members, setMembers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadMembers();
  }, [communityId]);

  const loadMembers = async () => {
    try {
      setIsLoading(true);
      const data = await getCommunityMembers(communityId);
      setMembers(data);
    } catch {
      toast.error('Failed to load members');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleUpdate = async (userId: string, role: string) => {
    try {
      await updateMemberRole(communityId, userId, role);
      toast.success('Role updated');
      loadMembers();
    } catch {
      toast.error('Failed to update role');
    }
  };

  const handleBan = async (userId: string) => {
    const reason = prompt('Reason for ban?');
    if (!reason) return;
    try {
      await banMember(communityId, userId, reason);
      toast.success('Member banned');
      loadMembers();
    } catch {
      toast.error('Failed to ban member');
    }
  };

  const filteredMembers = members.filter(m => 
    m.user?.full_name?.toLowerCase().includes(search.toLowerCase()) || 
    m.user?.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Input 
            placeholder="Search members..." 
            value={search} 
            onChange={e => setSearch(e.target.value)}
            leftIcon={<Search className="w-4 h-4 text-gray-400" />}
            className="h-12 rounded-2xl"
          />
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="secondary" className="px-3 py-1 text-sm font-bold">{members.length} Total</Badge>
        </div>
      </div>

      <div className="border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden bg-white dark:bg-gray-950">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-800">
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Member</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Role</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Joined</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {isLoading ? (
              <tr><td colSpan={4} className="p-12 text-center text-gray-400 font-bold animate-pulse">Loading members...</td></tr>
            ) : filteredMembers.length === 0 ? (
              <tr><td colSpan={4} className="p-12 text-center text-gray-400 font-bold">No members found</td></tr>
            ) : filteredMembers.map(member => (
              <tr key={member.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-500/10 flex items-center justify-center text-primary-700 dark:text-primary-300 font-black overflow-hidden shadow-sm">
                      {member.user?.avatar_url ? (
                        <img src={member.user.avatar_url} alt="" className="w-full h-full object-cover" />
                      ) : (
                        (member.user?.full_name || 'U').charAt(0).toUpperCase()
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white leading-tight">{member.user?.full_name || 'Anonymous'}</p>
                      <p className="text-sm text-gray-500 flex items-center gap-1.5"><Mail className="w-3 h-3" /> {member.user?.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                   <select 
                    value={member.role}
                    onChange={(e) => handleRoleUpdate(member.user_id, e.target.value)}
                    className="p-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl text-sm font-bold text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 shadow-sm"
                   >
                     <option value="member">Member</option>
                     <option value="moderator">Moderator</option>
                     <option value="instructor">Instructor</option>
                     <option value="admin">Admin</option>
                   </select>
                </td>
                <td className="px-6 py-4">
                   <p className="text-sm text-gray-500 font-semibold flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{new Date(member.joined_at).toLocaleDateString()}</p>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleBan(member.user_id)}
                      className={member.is_banned ? 'bg-red-50 text-red-600 border-red-100' : 'hover:bg-red-50 hover:text-red-600 hover:border-red-100'}
                    >
                      {member.is_banned ? 'Banned' : <Ban className="w-4 h-4" />}
                    </Button>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl text-gray-400 transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
