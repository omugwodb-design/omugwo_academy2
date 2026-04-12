import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart
} from 'recharts';
import { 
  Users, 
  Eye, 
  MousePointer, 
  TrendingUp, 
  DollarSign,
  Activity,
  Calendar,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';
import { format, subDays, startOfDay, endOfDay } from 'date-fns';
import { useAuthStore } from '@/stores/authStore';

// Types
interface AnalyticsMetrics {
  totalPageViews: number;
  uniqueVisitors: number;
  activeUsers: number;
  avgSessionDuration: number;
  bounceRate: number;
  totalConversions: number;
  conversionRate: number;
  revenue: number;
}

interface TimeSeriesData {
  date: string;
  pageViews: number;
  visitors: number;
  conversions: number;
  revenue: number;
}

interface FunnelData {
  name: string;
  visitors: number;
  dropOff: number;
  conversionRate: number;
}

interface TopPage {
  url: string;
  views: number;
  avgTime: number;
  bounceRate: number;
}

interface AnalyticsDashboardProps {
  dateRange?: { start: Date; end: Date };
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function AdminAnalyticsDashboard({ dateRange }: AnalyticsDashboardProps) {
  const { user } = useAuthStore();
  const [selectedRange, setSelectedRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [isLoading, setIsLoading] = useState(false);

  const endDate = endOfDay(new Date());
  const startDate = startOfDay(subDays(endDate, selectedRange === '7d' ? 7 : selectedRange === '30d' ? 30 : 90));

  // Fetch metrics
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['analytics-metrics', startDate, endDate],
    queryFn: async (): Promise<AnalyticsMetrics> => {
      const { data: events } = await supabase
        .from('analytics_events')
        .select('*')
        .gte('timestamp', startDate.toISOString())
        .lte('timestamp', endDate.toISOString());

      const { data: funnels } = await supabase
        .from('conversion_funnels')
        .select('*')
        .gte('started_at', startDate.toISOString())
        .lte('started_at', endDate.toISOString());

      const pageViews = events?.filter(e => e.event_type === 'page_view').length || 0;
      const uniqueVisitors = new Set(events?.map(e => e.device_fingerprint)).size || 0;
      const activeUsers = new Set(events?.filter(e => e.user_id).map(e => e.user_id)).size || 0;
      
      const totalFunnels = funnels?.length || 0;
      const completedFunnels = funnels?.filter(f => f.status === 'completed').length || 0;
      const totalRevenue = funnels?.filter(f => f.status === 'completed').reduce((sum, f) => sum + (f.total_value || 0), 0) || 0;

      return {
        totalPageViews: pageViews,
        uniqueVisitors,
        activeUsers,
        avgSessionDuration: 0, // Calculate from session data
        bounceRate: 0, // Calculate from events
        totalConversions: completedFunnels,
        conversionRate: totalFunnels > 0 ? (completedFunnels / totalFunnels) * 100 : 0,
        revenue: totalRevenue,
      };
    },
    enabled: !!user,
  });

  // Fetch time series data
  const { data: timeSeriesData } = useQuery({
    queryKey: ['analytics-time-series', startDate, endDate],
    queryFn: async (): Promise<TimeSeriesData[]> => {
      const days = selectedRange === '7d' ? 7 : selectedRange === '30d' ? 30 : 90;
      const data: TimeSeriesData[] = [];

      for (let i = 0; i < days; i++) {
        const date = subDays(endDate, i);
        const dateStr = format(date, 'yyyy-MM-dd');

        const { data: dayEvents } = await supabase
          .from('analytics_events')
          .select('event_type, device_fingerprint')
          .gte('timestamp', startOfDay(date).toISOString())
          .lte('timestamp', endOfDay(date).toISOString());

        const { data: dayFunnels } = await supabase
          .from('conversion_funnels')
          .select('total_value')
          .eq('status', 'completed')
          .gte('completed_at', startOfDay(date).toISOString())
          .lte('completed_at', endOfDay(date).toISOString());

        data.unshift({
          date: format(date, 'MMM dd'),
          pageViews: dayEvents?.filter(e => e.event_type === 'page_view').length || 0,
          visitors: new Set(dayEvents?.map(e => e.device_fingerprint)).size || 0,
          conversions: dayFunnels?.length || 0,
          revenue: dayFunnels?.reduce((sum, f) => sum + (f.total_value || 0), 0) || 0,
        });
      }

      return data;
    },
    enabled: !!user,
  });

  // Fetch funnel data
  const { data: funnelData } = useQuery({
    queryKey: ['analytics-funnels', startDate, endDate],
    queryFn: async (): Promise<FunnelData[]> => {
      const { data: funnels } = await supabase
        .from('conversion_funnels')
        .select('funnel_name, status')
        .gte('started_at', startDate.toISOString())
        .lte('started_at', endDate.toISOString());

      const funnelGroups = funnels?.reduce((acc, funnel) => {
        if (!acc[funnel.funnel_name]) {
          acc[funnel.funnel_name] = { total: 0, completed: 0 };
        }
        acc[funnel.funnel_name].total++;
        if (funnel.status === 'completed') {
          acc[funnel.funnel_name].completed++;
        }
        return acc;
      }, {} as Record<string, { total: number; completed: number }>);

      return Object.entries(funnelGroups || {}).map(([name, stats]) => ({
        name,
        visitors: stats.total,
        dropOff: stats.total - stats.completed,
        conversionRate: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
      }));
    },
    enabled: !!user,
  });

  // Fetch top pages
  const { data: topPages } = useQuery({
    queryKey: ['analytics-top-pages', startDate, endDate],
    queryFn: async (): Promise<TopPage[]> => {
      const { data: events } = await supabase
        .from('analytics_events')
        .select('url')
        .eq('event_type', 'page_view')
        .gte('timestamp', startDate.toISOString())
        .lte('timestamp', endDate.toISOString());

      const urlStats = events?.reduce((acc, event) => {
        const url = event.url?.split('?')[0] || 'unknown';
        if (!acc[url]) {
          acc[url] = { views: 0 };
        }
        acc[url].views++;
        return acc;
      }, {} as Record<string, { views: number }>);

      return Object.entries(urlStats || {})
        .map(([url, stats]) => ({
          url,
          views: stats.views,
          avgTime: 0,
          bounceRate: 0,
        }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 10);
    },
    enabled: !!user,
  });

  const handleExport = () => {
    // Export analytics data to CSV
    const csvData = timeSeriesData?.map(day => ({
      date: day.date,
      pageViews: day.pageViews,
      visitors: day.visitors,
      conversions: day.conversions,
      revenue: day.revenue,
    }));

    if (csvData) {
      const csv = [
        ['Date', 'Page Views', 'Visitors', 'Conversions', 'Revenue'].join(','),
        ...csvData.map(row => Object.values(row).join(','))
      ].join('\n');

      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `analytics-${format(new Date(), 'yyyy-MM-dd')}.csv`;
      a.click();
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-500">Track user behavior, conversions, and revenue</p>
        </div>
        <div className="flex gap-2">
          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value as '7d' | '30d' | '90d')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Page Views"
          value={metrics?.totalPageViews || 0}
          icon={<Eye className="w-5 h-5" />}
          trend={+12}
          color="blue"
        />
        <MetricCard
          title="Unique Visitors"
          value={metrics?.uniqueVisitors || 0}
          icon={<Users className="w-5 h-5" />}
          trend={+8}
          color="green"
        />
        <MetricCard
          title="Conversions"
          value={metrics?.totalConversions || 0}
          icon={<TrendingUp className="w-5 h-5" />}
          trend={metrics?.conversionRate || 0}
          suffix="%"
          color="purple"
        />
        <MetricCard
          title="Revenue"
          value={metrics?.revenue || 0}
          icon={<DollarSign className="w-5 h-5" />}
          trend={+15}
          prefix="$"
          color="orange"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Overview */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Traffic Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={timeSeriesData}>
              <defs>
                <linearGradient id="colorPageViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="date" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="pageViews" 
                stroke="#3B82F6" 
                fillOpacity={1} 
                fill="url(#colorPageViews)" 
              />
              <Area 
                type="monotone" 
                dataKey="visitors" 
                stroke="#10B981" 
                fillOpacity={0} 
                strokeDasharray="5 5"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Conversion Funnels</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={funnelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis type="number" stroke="#6B7280" />
              <YAxis dataKey="name" type="category" stroke="#6B7280" width={100} />
              <Tooltip />
              <Bar dataKey="visitors" fill="#3B82F6" name="Visitors" />
              <Bar dataKey="dropOff" fill="#EF4444" name="Drop-off" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Revenue Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="date" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip formatter={(value) => `$${value}`} />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#10B981" 
                strokeWidth={2}
                dot={{ fill: '#10B981' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Pages */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Top Pages</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 text-sm font-medium text-gray-600">Page</th>
                  <th className="text-right py-2 text-sm font-medium text-gray-600">Views</th>
                  <th className="text-right py-2 text-sm font-medium text-gray-600">Bounce Rate</th>
                </tr>
              </thead>
              <tbody>
                {topPages?.map((page, idx) => (
                  <tr key={idx} className="border-b border-gray-100">
                    <td className="py-2 text-sm text-gray-900 truncate max-w-[200px]">
                      {page.url}
                    </td>
                    <td className="py-2 text-sm text-gray-600 text-right">
                      {page.views.toLocaleString()}
                    </td>
                    <td className="py-2 text-sm text-gray-600 text-right">
                      {page.bounceRate}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Real-time Activity */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-green-500 animate-pulse" />
          <h3 className="text-lg font-semibold">Real-time Activity</h3>
          <span className="ml-auto text-sm text-gray-500">
            {metrics?.activeUsers || 0} active users now
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Active Sessions</p>
            <p className="text-2xl font-bold text-gray-900">{metrics?.activeUsers || 0}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Avg. Session Duration</p>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round((metrics?.avgSessionDuration || 0) / 60)}m
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Bounce Rate</p>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round(metrics?.bounceRate || 0)}%
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Pages/Session</p>
            <p className="text-2xl font-bold text-gray-900">
              {metrics?.totalPageViews && metrics?.uniqueVisitors 
                ? (metrics.totalPageViews / metrics.uniqueVisitors).toFixed(1) 
                : 0}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Metric Card Component
interface MetricCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend: number;
  color: 'blue' | 'green' | 'purple' | 'orange';
  prefix?: string;
  suffix?: string;
}

function MetricCard({ title, value, icon, trend, color, prefix = '', suffix = '' }: MetricCardProps) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
        <span className={`text-sm font-medium ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {trend >= 0 ? '+' : ''}{suffix ? trend : trend.toFixed(1)}{suffix}
        </span>
      </div>
      <p className="text-sm text-gray-600">{title}</p>
      <p className="text-2xl font-bold text-gray-900">
        {prefix}{value.toLocaleString()}{suffix}
      </p>
    </div>
  );
}

// Analytics Report Generator
export async function generateAnalyticsReport(
  startDate: Date,
  endDate: Date
): Promise<string> {
  const { data: events } = await supabase
    .from('analytics_events')
    .select('*')
    .gte('timestamp', startDate.toISOString())
    .lte('timestamp', endDate.toISOString());

  const { data: funnels } = await supabase
    .from('conversion_funnels')
    .select('*')
    .gte('started_at', startDate.toISOString())
    .lte('started_at', endDate.toISOString());

  const report = {
    period: `${format(startDate, 'MMM dd')} - ${format(endDate, 'MMM dd, yyyy')}`,
    summary: {
      totalEvents: events?.length || 0,
      uniqueVisitors: new Set(events?.map(e => e.device_fingerprint)).size || 0,
      pageViews: events?.filter(e => e.event_type === 'page_view').length || 0,
      conversions: funnels?.filter(f => f.status === 'completed').length || 0,
      revenue: funnels?.filter(f => f.status === 'completed').reduce((sum, f) => sum + (f.total_value || 0), 0) || 0,
    },
    topEvents: Object.entries(
      events?.reduce((acc, e) => {
        acc[e.event_name] = (acc[e.event_name] || 0) + 1;
        return acc;
      }, {} as Record<string, number>) || {}
    )
      .sort(([,a], [,b]) => (b as number) - (a as number))
      .slice(0, 10),
    funnels: funnels?.reduce((acc, funnel) => {
      if (!acc[funnel.funnel_name]) {
        acc[funnel.funnel_name] = { started: 0, completed: 0 };
      }
      acc[funnel.funnel_name].started++;
      if (funnel.status === 'completed') {
        acc[funnel.funnel_name].completed++;
      }
      return acc;
    }, {} as Record<string, { started: number; completed: number }>),
  };

  return JSON.stringify(report, null, 2);
}

export default AdminAnalyticsDashboard;
