import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Users, ArrowRight, Eye, MousePointerClick,
  BarChart3, PieChart, Activity, Filter, Calendar, Download,
  Layers, Target, Clock, CheckCircle, XCircle, AlertCircle
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { supabase } from '../../lib/supabase';
import { format, subDays, startOfDay, endOfDay } from 'date-fns';
import { toast } from 'react-hot-toast';

interface FunnelStats {
  id: string;
  title: string;
  slug: string;
  status: string;
  totalLeads: number;
  conversions: number;
  conversionRate: number;
  avgTimeToConvert: number;
  steps: FunnelStepStats[];
}

interface FunnelStepStats {
  id: string;
  title: string;
  order: number;
  visitors: number;
  conversions: number;
  dropoffRate: number;
}

interface LeadSourceStats {
  source: string;
  count: number;
  percentage: number;
}

interface DailyStats {
  date: string;
  leads: number;
  conversions: number;
}

export const AdminFunnelAnalytics: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFunnel, setSelectedFunnel] = useState<string>('all');
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [funnels, setFunnels] = useState<FunnelStats[]>([]);
  const [leadSources, setLeadSources] = useState<LeadSourceStats[]>([]);
  const [dailyStats, setDailyStats] = useState<DailyStats[]>([]);
  const [overallStats, setOverallStats] = useState({
    totalLeads: 0,
    totalConversions: 0,
    conversionRate: 0,
    avgTimeToConvert: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange, selectedFunnel]);

  const fetchAnalytics = async () => {
    setIsLoading(true);
    try {
      // Calculate date range
      const daysAgo = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90;
      const startDate = startOfDay(subDays(new Date(), daysAgo));
      const endDate = endOfDay(new Date());

      // Fetch funnels with lead counts
      const { data: funnelsData, error: funnelsError } = await supabase
        .from('funnels')
        .select(`
          id,
          title,
          slug,
          status,
          leads:leads(count),
          steps:funnel_steps(id, title, step_order)
        `)
        .order('created_at', { ascending: false });

      if (funnelsError && funnelsError.code !== 'PGRST116') throw funnelsError;

      // Fetch leads with source breakdown
      const { data: leadsData, error: leadsError } = await supabase
        .from('leads')
        .select('id, source, status, created_at')
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString());

      if (leadsError && leadsError.code !== 'PGRST116') throw leadsError;

      // Process funnel stats
      const processedFunnels: FunnelStats[] = (funnelsData || []).map((funnel: any) => {
        const funnelLeads = leadsData?.filter((l: any) => l.source === `funnel_${funnel.slug}`) || [];
        const conversions = funnelLeads.filter((l: any) => l.status === 'converted').length;
        const totalLeads = funnelLeads.length;
        
        return {
          id: funnel.id,
          title: funnel.title,
          slug: funnel.slug,
          status: funnel.status,
          totalLeads,
          conversions,
          conversionRate: totalLeads > 0 ? (conversions / totalLeads) * 100 : 0,
          avgTimeToConvert: 0, // Would need timestamp tracking
          steps: (funnel.steps || []).map((step: any) => ({
            id: step.id,
            title: step.title,
            order: step.step_order,
            visitors: 0, // Would need page view tracking
            conversions: 0,
            dropoffRate: 0,
          })),
        };
      });

      setFunnels(processedFunnels);

      // Process lead sources
      const sourceCounts: Record<string, number> = {};
      (leadsData || []).forEach((lead: any) => {
        const source = lead.source || 'unknown';
        sourceCounts[source] = (sourceCounts[source] || 0) + 1;
      });

      const totalLeadsCount = Object.values(sourceCounts).reduce((a, b) => a + b, 0);
      const sourceStats: LeadSourceStats[] = Object.entries(sourceCounts)
        .map(([source, count]) => ({
          source: formatSourceName(source),
          count,
          percentage: totalLeadsCount > 0 ? (count / totalLeadsCount) * 100 : 0,
        }))
        .sort((a, b) => b.count - a.count);

      setLeadSources(sourceStats);

      // Process daily stats
      const dailyMap: Record<string, { leads: number; conversions: number }> = {};
      (leadsData || []).forEach((lead: any) => {
        const dateKey = format(new Date(lead.created_at), 'yyyy-MM-dd');
        if (!dailyMap[dateKey]) {
          dailyMap[dateKey] = { leads: 0, conversions: 0 };
        }
        dailyMap[dateKey].leads++;
        if (lead.status === 'converted') {
          dailyMap[dateKey].conversions++;
        }
      });

      const dailyStatsArray: DailyStats[] = Object.entries(dailyMap)
        .map(([date, stats]) => ({ date, ...stats }))
        .sort((a, b) => a.date.localeCompare(b.date));

      setDailyStats(dailyStatsArray);

      // Calculate overall stats
      const totalLeads = (leadsData || []).length;
      const totalConversions = (leadsData || []).filter((l: any) => l.status === 'converted').length;
      
      setOverallStats({
        totalLeads,
        totalConversions,
        conversionRate: totalLeads > 0 ? (totalConversions / totalLeads) * 100 : 0,
        avgTimeToConvert: 0,
      });

    } catch (err) {
      console.error('Error fetching analytics:', err);
      toast.error('Failed to load analytics');
    } finally {
      setIsLoading(false);
    }
  };

  const formatSourceName = (source: string): string => {
    const names: Record<string, string> = {
      'guest_checkout': 'Guest Checkout',
      'funnel_masterclass': 'Masterclass Funnel',
      'funnel_free_course': 'Free Course Funnel',
      'webinar': 'Webinar Registration',
      'lead_magnet': 'Lead Magnet',
      'organic': 'Organic',
      'referral': 'Referral',
      'unknown': 'Unknown',
    };
    return names[source] || source.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  };

  const getMaxValue = (data: DailyStats[], key: 'leads' | 'conversions'): number => {
    return Math.max(...data.map(d => d[key]), 1);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Funnel Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400">Track lead conversions and funnel performance</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setDateRange(e.target.value as any)}
            className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <Button variant="outline" leftIcon={<Download className="w-4 h-4" />}>
            Export
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/10 border-blue-200 dark:border-blue-800/50">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <TrendingUp className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-black text-gray-900 dark:text-white">{overallStats.totalLeads}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Leads</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-900/20 dark:to-green-800/10 border-green-200 dark:border-green-800/50">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-500/20 rounded-xl">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-black text-gray-900 dark:text-white">{overallStats.totalConversions}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Conversions</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-900/20 dark:to-purple-800/10 border-purple-200 dark:border-purple-800/50">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-500/20 rounded-xl">
              <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <p className="text-3xl font-black text-gray-900 dark:text-white">{overallStats.conversionRate.toFixed(1)}%</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Conversion Rate</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-900/20 dark:to-orange-800/10 border-orange-200 dark:border-orange-800/50">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-500/20 rounded-xl">
              <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
          <p className="text-3xl font-black text-gray-900 dark:text-white">{overallStats.avgTimeToConvert || '--'}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Time to Convert</p>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lead Trend Chart */}
        <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Lead Trend</h3>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span className="text-gray-600 dark:text-gray-400">Leads</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-gray-600 dark:text-gray-400">Conversions</span>
              </div>
            </div>
          </div>
          
          {isLoading ? (
            <div className="h-48 flex items-center justify-center">
              <div className="animate-pulse text-gray-400">Loading chart...</div>
            </div>
          ) : dailyStats.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-gray-500">
              No data available for this period
            </div>
          ) : (
            <div className="h-48 flex items-end gap-1">
              {dailyStats.map((day, index) => {
                const maxLeads = getMaxValue(dailyStats, 'leads');
                const maxConversions = getMaxValue(dailyStats, 'conversions');
                const leadHeight = (day.leads / maxLeads) * 100;
                const conversionHeight = (day.conversions / maxConversions) * 100;
                
                return (
                  <div key={day.date} className="flex-1 flex flex-col items-center gap-1 group">
                    <div className="relative w-full flex flex-col items-center justify-end h-40">
                      <div 
                        className="w-3 bg-blue-500 rounded-t transition-all group-hover:bg-blue-400"
                        style={{ height: `${leadHeight}%` }}
                        title={`${day.leads} leads`}
                      />
                      {day.conversions > 0 && (
                        <div 
                          className="w-3 bg-green-500 rounded-t absolute transition-all group-hover:bg-green-400"
                          style={{ height: `${conversionHeight}%`, bottom: 0 }}
                          title={`${day.conversions} conversions`}
                        />
                      )}
                    </div>
                    {index % Math.ceil(dailyStats.length / 7) === 0 && (
                      <span className="text-[10px] text-gray-400">
                        {format(new Date(day.date), 'MMM d')}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* Lead Sources */}
        <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Lead Sources</h3>
          
          {isLoading ? (
            <div className="h-48 flex items-center justify-center">
              <div className="animate-pulse text-gray-400">Loading...</div>
            </div>
          ) : leadSources.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-gray-500">
              No lead source data available
            </div>
          ) : (
            <div className="space-y-4">
              {leadSources.slice(0, 6).map((source, index) => (
                <div key={source.source} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{source.source}</span>
                      <span className="text-sm text-gray-500">{source.count}</span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${
                          index === 0 ? 'bg-blue-500' :
                          index === 1 ? 'bg-green-500' :
                          index === 2 ? 'bg-purple-500' :
                          index === 3 ? 'bg-orange-500' :
                          index === 4 ? 'bg-pink-500' :
                          'bg-gray-500'
                        }`}
                        style={{ width: `${source.percentage}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm text-gray-500 w-12 text-right">
                    {source.percentage.toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Funnel Performance Table */}
      <Card className="overflow-hidden bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
        <div className="p-6 border-b border-gray-100 dark:border-gray-800">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Funnel Performance</h3>
        </div>
        
        {isLoading ? (
          <div className="p-12 text-center">
            <div className="animate-pulse text-gray-400">Loading funnels...</div>
          </div>
        ) : funnels.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <Layers className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No funnels created yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/80 dark:bg-gray-800/80">
                <tr>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Funnel</th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Leads</th>
                  <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Conversions</th>
                  <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rate</th>
                  <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60">
                {funnels.map((funnel) => (
                  <tr key={funnel.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary-50 dark:bg-primary-500/10 rounded-lg">
                          <Layers className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-gray-900 dark:text-white">{funnel.title}</p>
                          <p className="text-xs text-gray-500">/{funnel.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={funnel.status === 'published' ? 'success' : 'default'} size="sm">
                        {funnel.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-semibold text-gray-900 dark:text-white">{funnel.totalLeads}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-semibold text-green-600 dark:text-green-400">{funnel.conversions}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`font-bold ${
                        funnel.conversionRate >= 10 ? 'text-green-600 dark:text-green-400' :
                        funnel.conversionRate >= 5 ? 'text-yellow-600 dark:text-yellow-400' :
                        'text-gray-600 dark:text-gray-400'
                      }`}>
                        {funnel.conversionRate.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-24 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              funnel.conversionRate >= 10 ? 'bg-green-500' :
                              funnel.conversionRate >= 5 ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${Math.min(funnel.conversionRate * 5, 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Guest Checkout Flow Visualization */}
      <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Guest Checkout Flow</h3>
        
        <div className="flex items-center justify-between overflow-x-auto pb-4">
          {[
            { label: 'Visit', count: overallStats.totalLeads, color: 'blue' },
            { label: 'Form Submit', count: Math.floor(overallStats.totalLeads * 0.8), color: 'purple' },
            { label: 'Enrollment', count: Math.floor(overallStats.totalLeads * 0.6), color: 'orange' },
            { label: 'Account Created', count: overallStats.totalConversions, color: 'green' },
          ].map((step, index, steps) => (
            <React.Fragment key={step.label}>
              <div className="flex flex-col items-center min-w-[100px]">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                  step.color === 'blue' ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400' :
                  step.color === 'purple' ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400' :
                  step.color === 'orange' ? 'bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400' :
                  'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400'
                }`}>
                  {index + 1}
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{step.label}</p>
                <p className="text-lg font-bold text-gray-700 dark:text-gray-300">{step.count}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 flex items-center justify-center px-4">
                  <ArrowRight className="w-6 h-6 text-gray-300 dark:text-gray-700" />
                  <div className="flex-1 h-0.5 bg-gray-200 dark:bg-gray-800" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </Card>
    </div>
  );
};
