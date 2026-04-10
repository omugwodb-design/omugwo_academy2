import React, { useState, useEffect } from 'react';
import { 
  Mail, Plus, Search, Edit, Trash2, Send, Clock, Users, 
  Eye, Copy, FileText, Settings, BarChart3, TrendingUp,
  CheckCircle, XCircle, AlertCircle, RefreshCw
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { supabase } from '../../lib/supabase';
import { format, formatDistanceToNow } from 'date-fns';
import { toast } from 'react-hot-toast';
import { useConfirm } from '../../hooks/useConfirm';

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  type: 'welcome' | 'followup' | 'course_enrollment' | 'abandoned_cart' | 'custom';
  is_active: boolean;
  trigger_event: string;
  delay_hours: number;
  created_at: string;
  updated_at: string;
}

interface EmailLog {
  id: string;
  template_id: string | null;
  recipient_email: string;
  subject: string;
  status: 'sent' | 'delivered' | 'opened' | 'clicked' | 'bounced' | 'failed';
  sent_at: string;
  opened_at: string | null;
  clicked_at: string | null;
}

type TabType = 'templates' | 'logs' | 'analytics' | 'settings';

export const AdminEmails: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('templates');
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [logs, setLogs] = useState<EmailLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<EmailTemplate | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    body: '',
    type: 'custom' as EmailTemplate['type'],
    is_active: true,
    trigger_event: '',
    delay_hours: 0,
  });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      if (activeTab === 'templates') {
        const { data, error } = await supabase
          .from('email_templates')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (error && error.code !== 'PGRST116') throw error;
        setTemplates(data || []);
      } else if (activeTab === 'logs') {
        const { data, error } = await supabase
          .from('email_logs')
          .select('*')
          .order('sent_at', { ascending: false })
          .limit(100);
        
        if (error && error.code !== 'PGRST116') throw error;
        setLogs(data || []);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      toast.error('Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  const openCreate = () => {
    setEditingTemplate(null);
    setFormData({
      name: '',
      subject: '',
      body: '',
      type: 'custom',
      is_active: true,
      trigger_event: '',
      delay_hours: 0,
    });
    setShowModal(true);
  };

  const openEdit = (template: EmailTemplate) => {
    setEditingTemplate(template);
    setFormData({
      name: template.name,
      subject: template.subject,
      body: template.body,
      type: template.type,
      is_active: template.is_active,
      trigger_event: template.trigger_event,
      delay_hours: template.delay_hours,
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!formData.name || !formData.subject || !formData.body) {
      toast.error('Name, subject, and body are required');
      return;
    }

    try {
      const payload = {
        ...formData,
        updated_at: new Date().toISOString(),
      };

      if (editingTemplate) {
        const { error } = await supabase
          .from('email_templates')
          .update(payload)
          .eq('id', editingTemplate.id);
        if (error) throw error;
        toast.success('Template updated');
      } else {
        const { error } = await supabase
          .from('email_templates')
          .insert({ ...payload, created_at: new Date().toISOString() });
        if (error) throw error;
        toast.success('Template created');
      }

      setShowModal(false);
      fetchData();
    } catch (err) {
      console.error('Error saving template:', err);
      toast.error('Failed to save template');
    }
  };

  const { confirm, ConfirmDialog } = useConfirm();

  const handleDelete = async (id: string) => {
    const confirmed = await confirm({
      title: 'Delete Email Template',
      description: 'Are you sure you want to delete this template? This action cannot be undone.',
      confirmText: 'Delete',
      danger: true,
    });
    if (!confirmed) return;
    
    try {
      const { error } = await supabase
        .from('email_templates')
        .delete()
        .eq('id', id);
      if (error) throw error;
      setTemplates(prev => prev.filter(t => t.id !== id));
      toast.success('Template deleted');
    } catch (err) {
      toast.error('Failed to delete template');
    }
  };

  const handleToggleActive = async (template: EmailTemplate) => {
    try {
      const { error } = await supabase
        .from('email_templates')
        .update({ is_active: !template.is_active, updated_at: new Date().toISOString() })
        .eq('id', template.id);
      if (error) throw error;
      setTemplates(prev => prev.map(t => 
        t.id === template.id ? { ...t, is_active: !t.is_active } : t
      ));
      toast.success(template.is_active ? 'Template deactivated' : 'Template activated');
    } catch (err) {
      toast.error('Failed to update template');
    }
  };

  const getStatusColor = (status: EmailLog['status']) => {
    switch (status) {
      case 'sent': return 'info';
      case 'delivered': return 'success';
      case 'opened': return 'success';
      case 'clicked': return 'success';
      case 'bounced': return 'error';
      case 'failed': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: EmailLog['status']) => {
    switch (status) {
      case 'sent': return <Clock className="w-3 h-3" />;
      case 'delivered': return <CheckCircle className="w-3 h-3" />;
      case 'opened': return <Eye className="w-3 h-3" />;
      case 'clicked': return <TrendingUp className="w-3 h-3" />;
      case 'bounced': return <AlertCircle className="w-3 h-3" />;
      case 'failed': return <XCircle className="w-3 h-3" />;
      default: return null;
    }
  };

  const getTypeLabel = (type: EmailTemplate['type']) => {
    const labels: Record<EmailTemplate['type'], string> = {
      welcome: 'Welcome Email',
      followup: 'Follow-up',
      course_enrollment: 'Course Enrollment',
      abandoned_cart: 'Abandoned Cart',
      custom: 'Custom',
    };
    return labels[type] || type;
  };

  const filteredTemplates = templates.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredLogs = logs.filter(l => 
    l.recipient_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Stats calculation
  const stats = {
    totalSent: logs.length,
    delivered: logs.filter(l => ['delivered', 'opened', 'clicked'].includes(l.status)).length,
    opened: logs.filter(l => ['opened', 'clicked'].includes(l.status)).length,
    clicked: logs.filter(l => l.status === 'clicked').length,
    failed: logs.filter(l => ['bounced', 'failed'].includes(l.status)).length,
  };

  const openRate = stats.totalSent > 0 ? ((stats.opened / stats.totalSent) * 100).toFixed(1) : '0';
  const clickRate = stats.totalSent > 0 ? ((stats.clicked / stats.totalSent) * 100).toFixed(1) : '0';

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Email Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage email templates, view logs, and track analytics</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />} onClick={openCreate}>
          Create Template
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200 dark:border-gray-800 pb-2">
        {[
          { id: 'templates', label: 'Templates', icon: FileText },
          { id: 'logs', label: 'Email Logs', icon: Mail },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          { id: 'settings', label: 'Settings', icon: Settings },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border-b-2 border-primary-500'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search */}
      {(activeTab === 'templates' || activeTab === 'logs') && (
        <Card className="p-4 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
          <Input
            placeholder={`Search ${activeTab}...`}
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </Card>
      )}

      {/* Templates Tab */}
      {activeTab === 'templates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-48 bg-gray-200 dark:bg-gray-800 animate-pulse rounded-xl" />
            ))
          ) : filteredTemplates.length === 0 ? (
            <div className="col-span-full py-12 text-center text-gray-500">
              <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No email templates found. Create your first template!</p>
            </div>
          ) : (
            filteredTemplates.map((template) => (
              <Card key={template.id} className="p-5 flex flex-col group">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-primary-50 dark:bg-primary-500/10 text-primary-600 rounded-xl">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleToggleActive(template)}
                      className={`p-1.5 rounded-lg ${template.is_active ? 'text-green-500 hover:bg-green-50' : 'text-gray-400 hover:bg-gray-100'}`}
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => openEdit(template)}
                      className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(template.id)}
                      className="p-1.5 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 line-clamp-1">{template.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{template.subject}</p>
                
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant={template.type === 'welcome' ? 'success' : template.type === 'followup' ? 'info' : 'default'} size="sm">
                    {getTypeLabel(template.type)}
                  </Badge>
                  <Badge variant={template.is_active ? 'success' : 'default'} size="sm">
                    {template.is_active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                
                {template.delay_hours > 0 && (
                  <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Sends {template.delay_hours}h after trigger
                    </p>
                  </div>
                )}
              </Card>
            ))
          )}
        </div>
      )}

      {/* Logs Tab */}
      {activeTab === 'logs' && (
        <Card className="overflow-hidden bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/80 dark:bg-gray-800/80 border-b border-gray-100 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Recipient</th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60">
                {isLoading ? (
                  Array(5).fill(0).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      {[...Array(4)].map((_, j) => (
                        <td key={j} className="px-6 py-4">
                          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                      <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No email logs found</p>
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-medium text-sm text-gray-900 dark:text-white">{log.recipient_email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-1">{log.subject}</p>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={getStatusColor(log.status)} size="sm" className="flex items-center gap-1 w-fit">
                          {getStatusIcon(log.status)}
                          {log.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {formatDistanceToNow(new Date(log.sent_at), { addSuffix: true })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-500/10 text-blue-600 rounded-xl">
                  <Send className="w-6 h-6" />
                </div>
              </div>
              <p className="text-3xl font-black text-gray-900 dark:text-white">{stats.totalSent}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Sent</p>
            </Card>
            
            <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-green-50 dark:bg-green-500/10 text-green-600 rounded-xl">
                  <CheckCircle className="w-6 h-6" />
                </div>
              </div>
              <p className="text-3xl font-black text-gray-900 dark:text-white">{stats.delivered}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Delivered</p>
            </Card>
            
            <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-50 dark:bg-purple-500/10 text-purple-600 rounded-xl">
                  <Eye className="w-6 h-6" />
                </div>
              </div>
              <p className="text-3xl font-black text-gray-900 dark:text-white">{openRate}%</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Open Rate</p>
            </Card>
            
            <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-orange-50 dark:bg-orange-500/10 text-orange-600 rounded-xl">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
              <p className="text-3xl font-black text-gray-900 dark:text-white">{clickRate}%</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Click Rate</p>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Email Activity</h3>
            <div className="space-y-4">
              {logs.slice(0, 10).map((log) => (
                <div key={log.id} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                  <div className={`p-2 rounded-lg ${
                    log.status === 'opened' ? 'bg-green-100 dark:bg-green-500/20 text-green-600' :
                    log.status === 'clicked' ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-600' :
                    log.status === 'failed' ? 'bg-red-100 dark:bg-red-500/20 text-red-600' :
                    'bg-blue-100 dark:bg-blue-500/20 text-blue-600'
                  }`}>
                    {getStatusIcon(log.status)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{log.subject}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{log.recipient_email}</p>
                  </div>
                  <p className="text-xs text-gray-400">
                    {formatDistanceToNow(new Date(log.sent_at), { addSuffix: true })}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Email Settings</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Default Sender Name
              </label>
              <Input placeholder="Omugwo Academy" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Default Reply-To Email
              </label>
              <Input placeholder="support@omugwoacademy.com" />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Enable Email Tracking</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Track opens and clicks for sent emails</p>
              </div>
              <button className="relative w-12 h-6 bg-primary-500 rounded-full">
                <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow" />
              </button>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Auto Follow-up</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Automatically send follow-up emails to non-openers</p>
              </div>
              <button className="relative w-12 h-6 bg-gray-300 dark:bg-gray-700 rounded-full">
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow" />
              </button>
            </div>
            
            <Button>Save Settings</Button>
          </div>
        </Card>
      )}

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {editingTemplate ? 'Edit Template' : 'Create Email Template'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Template Name
                </label>
                <Input
                  value={formData.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Welcome Email for New Users"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, type: e.target.value as EmailTemplate['type'] })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl"
                >
                  <option value="welcome">Welcome Email</option>
                  <option value="followup">Follow-up</option>
                  <option value="course_enrollment">Course Enrollment</option>
                  <option value="abandoned_cart">Abandoned Cart</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Subject Line
                </label>
                <Input
                  value={formData.subject}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g., Welcome to Omugwo Academy!"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email Body (HTML)
                </label>
                <textarea
                  value={formData.body}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, body: e.target.value })}
                  rows={10}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl font-mono text-sm"
                  placeholder="<p>Hello {{name}},</p>&#10;<p>Welcome to Omugwo Academy!</p>"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Available variables: {`{{name}}, {{email}}, {{course_name}}, {{enrollment_date}}`}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Trigger Event
                  </label>
                  <Input
                    value={formData.trigger_event}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, trigger_event: e.target.value })}
                    placeholder="e.g., user_signup, enrollment_created"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Delay (hours)
                  </label>
                  <Input
                    type="number"
                    value={formData.delay_hours}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, delay_hours: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300"
                />
                <label htmlFor="is_active" className="text-sm text-gray-700 dark:text-gray-300">
                  Active (will be sent automatically)
                </label>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={handleSave} leftIcon={<CheckCircle className="w-4 h-4" />}>
                {editingTemplate ? 'Update Template' : 'Create Template'}
              </Button>
            </div>
          </Card>
        </div>
      )}
      {ConfirmDialog}
    </div>
  );
};
