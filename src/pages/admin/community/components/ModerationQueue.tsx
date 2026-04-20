import React, { useState, useEffect } from 'react';
import { Card } from '../../../../components/ui/Card';
import { Button } from '../../../../components/ui/Button';
import { Badge } from '../../../../components/ui/Badge';
import { Flag, CheckCircle, EyeOff, XCircle, User, MessageSquare, AlertCircle } from 'lucide-react';
import { getReports, resolveReport } from '../../../../core/community/community-service';
import { toast } from 'react-hot-toast';

interface ModerationQueueProps {
  communityId?: string;
}

export const ModerationQueue: React.FC<ModerationQueueProps> = ({ communityId }) => {
  const [reports, setReports] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, [communityId]);

  const loadReports = async () => {
    try {
      setIsLoading(true);
      const data = await getReports('pending');
      // Filter by community if provided (requires migration update to store community_id in reports)
      setReports(communityId ? data.filter((r: any) => r.community_id === communityId) : data);
    } catch {
      toast.error('Failed to load reports');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResolve = async (reportId: string, action: 'approved' | 'rejected' | 'hidden') => {
    try {
      await resolveReport(reportId, action);
      toast.success(`Report ${action === 'approved' ? 'resolved' : action}`);
      loadReports();
    } catch {
      toast.error('Failed to resolve report');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
           <Flag className="w-5 h-5 text-red-500" />
           Flagged Content Queue
        </h3>
        <Badge variant="error" className="px-3 py-1 font-black">{reports.length} Pending</Badge>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isLoading ? (
          <div className="p-12 text-center animate-pulse text-gray-400 font-bold">Checking queue...</div>
        ) : reports.length === 0 ? (
          <Card className="p-12 text-center border-none ring-1 ring-gray-100 dark:ring-gray-800">
             <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
             <p className="text-lg font-black text-gray-900 dark:text-white mb-1">Queue is clear!</p>
             <p className="text-gray-500">No content requires moderation at this time.</p>
          </Card>
        ) : reports.map((report) => (
          <Card key={report.id} className="p-8 border-none shadow-lg ring-1 ring-gray-100 dark:ring-gray-800 bg-white dark:bg-gray-950">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-4">
                   <div className="bg-red-50 text-red-600 p-2 rounded-xl">
                      <AlertCircle className="w-4 h-4" />
                   </div>
                   <div>
                     <p className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">Reported for: {report.reason}</p>
                     <p className="text-xs text-gray-400 font-bold tracking-tight">Reported by {report.reporter?.full_name || 'System'} • {new Date(report.created_at).toLocaleString()}</p>
                   </div>
                </div>

                <div className="p-6 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800 mb-4">
                   <p className="text-gray-900 dark:text-gray-100 font-medium leading-relaxed italic capitalize">"{report.post?.content || 'Content not available'}"</p>
                </div>
                
                {report.details && (
                  <p className="text-xs text-gray-500 mb-4 font-semibold px-2">Moderator Note: {report.details}</p>
                )}

                <div className="flex items-center gap-4 py-3 px-4 bg-gray-100/50 dark:bg-gray-800/50 rounded-xl w-fit">
                   <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs font-black text-gray-600 dark:text-gray-300">Author: {report.post?.author?.full_name || 'User'}</span>
                   </div>
                </div>
              </div>

              <div className="md:w-48 flex md:flex-col gap-2">
                <Button 
                  variant="success" 
                  className="w-full h-12 shadow-sm shadow-green-500/20"
                  leftIcon={<CheckCircle className="w-4 h-4" />}
                  onClick={() => handleResolve(report.id, 'approved')}
                >
                  Approve
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full h-12 border-red-100 text-red-600 hover:bg-red-50"
                  leftIcon={<EyeOff className="w-4 h-4" />}
                  onClick={() => handleResolve(report.id, 'hidden')}
                >
                  Hide Post
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full h-12"
                  leftIcon={<XCircle className="w-4 h-4" />}
                  onClick={() => handleResolve(report.id, 'rejected')}
                >
                  Dismiss
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
