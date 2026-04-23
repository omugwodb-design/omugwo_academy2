import React, { useEffect, useMemo, useState } from 'react';
import { Settings, User, Bell, Shield, CreditCard, Globe, Mail, RefreshCw, Save, Palette, Workflow, Activity, Terminal, AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { MediaUpload } from '../../components/ui/MediaUpload';
import { BrandLogo } from '../../components/branding/BrandLogo';
import { BrandingConfig, emitBrandingUpdated, getDefaultBranding } from '../../components/branding/BrandingProvider';
import { supabase } from '../../lib/supabase';
import { useAuthStore } from '../../stores/authStore';
import { toast } from 'react-hot-toast';
import { useConfirm } from '../../hooks/useConfirm';

type SettingsSection = 'branding' | 'general' | 'profile' | 'notifications' | 'security' | 'billing' | 'custom-domain' | 'email' | 'integrations';

type AdminSettingsState = {
  academyName: string;
  supportEmail: string;
  academyDescription: string;
  notificationsEnabled: boolean;
  weeklyDigestEnabled: boolean;
  marketingEmailsEnabled: boolean;
  maintenanceMode: boolean;
  allowNewRegistrations: boolean;
  requireEmailVerification: boolean;
  defaultCurrency: string;
  taxRate: string;
  customDomain: string;
  enforceHttps: boolean;
  emailSenderName: string;
  emailSenderAddress: string;
  replyToEmail: string;
  // SMTP Settings
  smtpHost: string;
  smtpPort: string;
  smtpUser: string;
  smtpPass: string;
  useSmtp: boolean;
  smtpSecure: boolean;
};

type AdminProfileState = {
  name: string;
  email: string;
  role: string;
};

type BrandingState = BrandingConfig;

const DEFAULT_SETTINGS: AdminSettingsState = {
  academyName: 'Omugwo Academy',
  supportEmail: 'support@omugwo.com',
  academyDescription: 'Omugwo Academy is the premier destination for postnatal care education.',
  notificationsEnabled: true,
  weeklyDigestEnabled: true,
  marketingEmailsEnabled: false,
  maintenanceMode: false,
  allowNewRegistrations: true,
  requireEmailVerification: true,
  defaultCurrency: 'NGN',
  taxRate: '0',
  customDomain: '',
  enforceHttps: true,
  emailSenderName: 'Omugwo Academy',
  emailSenderAddress: 'support@omugwo.com',
  replyToEmail: 'support@omugwo.com',
  smtpHost: '',
  smtpPort: '587',
  smtpUser: '',
  smtpPass: '',
  useSmtp: false,
  smtpSecure: false,
};

const sections: { id: SettingsSection; label: string; icon: React.ComponentType<any>; }[] = [
  { id: 'branding', label: 'Branding', icon: Palette },
  { id: 'general', label: 'General', icon: Settings },
  { id: 'profile', label: 'Admin Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'custom-domain', label: 'Custom Domain', icon: Globe },
  { id: 'email', label: 'Email Setup', icon: Mail },
  { id: 'integrations', label: 'Integrations', icon: Workflow },
];

const ToggleRow: React.FC<{
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}> = ({ label, description, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-900/60 p-4">
    <div>
      <p className="text-sm font-semibold text-gray-900 dark:text-white">{label}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{description}</p>
    </div>
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${checked ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-700'}`}
    >
      <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  </div>
);

export const AdminSettings: React.FC = () => {
  const { user: currentUser, loadUser } = useAuthStore();
  const [activeSection, setActiveSection] = useState<SettingsSection>('branding');
  const [settings, setSettings] = useState<AdminSettingsState>(DEFAULT_SETTINGS);
  const [branding, setBranding] = useState<BrandingState>(getDefaultBranding());
  const [profile, setProfile] = useState<AdminProfileState>({ name: '', email: '', role: '' });
  const [siteConfigId, setSiteConfigId] = useState<string | null>(null);
  const [appSettingsId, setAppSettingsId] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isTestingSmtp, setIsTestingSmtp] = useState(false);
  const [integrationsData, setIntegrationsData] = useState<any>(null);

  const summary = useMemo(() => ({
    branding: 'Manage the academy logo and shared brand identity across the platform.',
    general: 'Academy branding, support contact, and description.',
    profile: 'Your personal admin identity and account summary.',
    notifications: 'Internal alert preferences and digest behavior.',
    security: 'Registration and maintenance access controls.',
    billing: 'Platform billing defaults and tax configuration.',
    'custom-domain': 'Custom domain and HTTPS preferences.',
    email: 'Default sender identity for academy communication.',
    integrations: 'Monitor and configure third-party service connections.',
  }), []);

  useEffect(() => {
    const loadSettings = async () => {
      setIsLoading(true);
      try {
        const [siteConfigResult, appSettingsResult, profileResult] = await Promise.all([
          supabase.from('site_config').select('*').order('updated_at', { ascending: false }).limit(1).maybeSingle(),
          supabase.from('app_settings').select('*').limit(1).maybeSingle(),
          currentUser?.id
            ? supabase.from('users').select('*').eq('id', currentUser.id).maybeSingle()
            : Promise.resolve({ data: null, error: null } as any),
        ]);

        if (siteConfigResult.error) throw siteConfigResult.error;
        if (appSettingsResult.error) throw appSettingsResult.error;
        if (profileResult.error) throw profileResult.error;

        let siteConfig = siteConfigResult.data;
        if (!siteConfig) {
          const created = await supabase
            .from('site_config')
            .insert({ name: DEFAULT_SETTINGS.academyName, global_styles: { admin_settings: DEFAULT_SETTINGS } as any })
            .select('*')
            .single();
          if (created.error) throw created.error;
          siteConfig = created.data;
        }

        let appSettings = appSettingsResult.data;
        if (!appSettings) {
          const created = await supabase
            .from('app_settings')
            .insert({ default_currency: DEFAULT_SETTINGS.defaultCurrency })
            .select('*')
            .single();
          if (created.error) throw created.error;
          appSettings = created.data;
        }

        const globalStyles = (siteConfig?.global_styles && typeof siteConfig.global_styles === 'object' && !Array.isArray(siteConfig.global_styles))
          ? siteConfig.global_styles as Record<string, any>
          : {};
        const persistedBranding = globalStyles.branding && typeof globalStyles.branding === 'object'
          ? globalStyles.branding as Partial<BrandingState>
          : {};
        const persisted = globalStyles.admin_settings && typeof globalStyles.admin_settings === 'object'
          ? globalStyles.admin_settings as Partial<AdminSettingsState>
          : {};

        setSiteConfigId(siteConfig.id);
        setAppSettingsId(appSettings.id);
        setBranding({
          brandName: String(siteConfig.name || persistedBranding.brandName || getDefaultBranding().brandName),
          logoUrl: String(persistedBranding.logoUrl || ''),
          logoAlt: String(persistedBranding.logoAlt || `${siteConfig.name || persistedBranding.brandName || getDefaultBranding().brandName} logo`),
        });
        setSettings({
          ...DEFAULT_SETTINGS,
          ...persisted,
          academyName: siteConfig.name || persisted.academyName || DEFAULT_SETTINGS.academyName,
          defaultCurrency: appSettings.default_currency || persisted.defaultCurrency || DEFAULT_SETTINGS.defaultCurrency,
        });

        setIntegrationsData(globalStyles.integrations || null);
        const profileRow = profileResult.data;
        setProfile({
          name: profileRow?.full_name || currentUser?.fullName || '',
          email: profileRow?.email || currentUser?.email || '',
          role: profileRow?.role || currentUser?.role || 'admin',
        });
      } catch (err: any) {
        console.error('Failed to load admin settings:', err);
        toast.error(err?.message || 'Failed to load settings');
      } finally {
        setIsLoading(false);
      }
    };

    loadSettings();
  }, [currentUser?.email, currentUser?.fullName, currentUser?.id, currentUser?.role]);

  const setField = <K extends keyof AdminSettingsState>(key: K, value: AdminSettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!siteConfigId || !appSettingsId || !currentUser?.id) {
      toast.error('Settings are not ready yet');
      return;
    }

    setIsSaving(true);
    try {
      const { data: currentConfig, error: configReadError } = await supabase
        .from('site_config')
        .select('global_styles')
        .eq('id', siteConfigId)
        .single();

      if (configReadError) throw configReadError;

      const existingGlobalStyles = (currentConfig?.global_styles && typeof currentConfig.global_styles === 'object' && !Array.isArray(currentConfig.global_styles))
        ? currentConfig.global_styles as Record<string, any>
        : {};

      const nextGlobalStyles = {
        ...existingGlobalStyles,
        branding: {
          brandName: branding.brandName.trim() || settings.academyName.trim() || DEFAULT_SETTINGS.academyName,
          logoUrl: branding.logoUrl.trim(),
          logoAlt: branding.logoAlt.trim() || `${branding.brandName.trim() || settings.academyName.trim() || DEFAULT_SETTINGS.academyName} logo`,
        },
        admin_settings: {
          ...settings,
          academyName: settings.academyName.trim(),
          supportEmail: settings.supportEmail.trim(),
          academyDescription: settings.academyDescription.trim(),
          customDomain: settings.customDomain.trim(),
          emailSenderName: settings.emailSenderName.trim(),
          emailSenderAddress: settings.emailSenderAddress.trim(),
          replyToEmail: settings.replyToEmail.trim(),
          smtpHost: settings.smtpHost.trim(),
          smtpUser: settings.smtpUser.trim(),
        },
      };

      const updates = await Promise.all([
        supabase
          .from('site_config')
          .update({
            name: branding.brandName.trim() || settings.academyName.trim() || DEFAULT_SETTINGS.academyName,
            global_styles: nextGlobalStyles as any,
            updated_at: new Date().toISOString(),
          })
          .eq('id', siteConfigId),
        supabase
          .from('app_settings')
          .update({
            default_currency: settings.defaultCurrency,
            updated_at: new Date().toISOString(),
          })
          .eq('id', appSettingsId),
        supabase
          .from('users')
          .update({
            name: profile.name.trim() || profile.email,
            updated_at: new Date().toISOString(),
          })
          .eq('id', currentUser.id),
      ]);

      const firstError = updates.find((result) => result.error)?.error;
      if (firstError) throw firstError;

      emitBrandingUpdated({
        brandName: branding.brandName.trim() || settings.academyName.trim() || DEFAULT_SETTINGS.academyName,
        logoUrl: branding.logoUrl.trim(),
        logoAlt: branding.logoAlt.trim() || `${branding.brandName.trim() || settings.academyName.trim() || DEFAULT_SETTINGS.academyName} logo`,
      });
      await loadUser();
      toast.success('Settings saved successfully');
    } catch (err: any) {
      console.error('Failed to save settings:', err);
      toast.error(err?.message || 'Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestSmtp = async () => {
    if (!settings.smtpHost || !settings.smtpUser || !settings.smtpPass) {
      toast.error('Please fill in SMTP Host, User, and Pass first');
      return;
    }

    setIsTestingSmtp(true);
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: settings.supportEmail || profile.email,
          subject: 'SMTP Connection Test - Omugwo Academy',
          html: `
            <h1>SMTP Test Successful!</h1>
            <p>Your SMTP settings are correctly configured for Omugwo Academy.</p>
            <p><strong>Host:</strong> ${settings.smtpHost}</p>
            <p><strong>User:</strong> ${settings.smtpUser}</p>
            <hr />
            <p>Sent at: ${new Date().toLocaleString()}</p>
          `,
          // Pass credentials directly for testing before saving if needed, 
          // or just save first. The API currently fetches from DB, so we should save first.
          testSettings: settings.useSmtp ? settings : null,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        toast.success('Test email sent! Please check your inbox.');
      } else {
        throw new Error(data.error || 'Failed to send test email');
      }
    } catch (err: any) {
      console.error('SMTP Test Error:', err);
      toast.error(`SMTP Test Failed: ${err.message}`);
    } finally {
      setIsTestingSmtp(false);
    }
  };

  const { confirm, ConfirmDialog } = useConfirm();

  const handleReset = async () => {
    const confirmed = await confirm({
      title: 'Reset Settings',
      description: 'Reset all configurable academy settings back to defaults?',
      confirmText: 'Reset',
      danger: true,
    });
    if (!confirmed) return;
    setSettings(DEFAULT_SETTINGS);
    setBranding(getDefaultBranding());
    toast.success('Defaults restored locally. Click Save Changes to persist them.');
  };

  const renderSection = () => {
    if (activeSection === 'branding') {
      return (
        <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 tracking-tight">Branding</h3>
          <div className="grid grid-cols-1 xl:grid-cols-[320px,1fr] gap-6">
            <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/60 p-6 space-y-4">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Live Preview</p>
              <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 p-5">
                <BrandLogo brandingOverride={branding} />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Saved branding is used across the marketing website, website builder preview, admin dashboard, and LMS surfaces.
              </p>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Brand Name</label>
                  <Input
                    value={branding.brandName}
                    onChange={(e) => {
                      const brandName = e.target.value;
                      setBranding((prev) => ({
                        ...prev,
                        brandName,
                        logoAlt: prev.logoAlt === `${prev.brandName} logo` || !prev.logoAlt ? `${brandName} logo` : prev.logoAlt,
                      }));
                      setSettings((prev) => ({ ...prev, academyName: brandName }));
                    }}
                    placeholder="Omugwo Academy"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Logo Alt Text</label>
                  <Input
                    value={branding.logoAlt}
                    onChange={(e) => setBranding((prev) => ({ ...prev, logoAlt: e.target.value }))}
                    placeholder="Omugwo Academy logo"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Platform Logo</label>
                <MediaUpload
                  value={branding.logoUrl}
                  onChange={(url) => setBranding((prev) => ({ ...prev, logoUrl: url }))}
                  bucket="assets"
                  folder="branding"
                  type="image"
                  placeholder="Upload logo"
                  className="min-h-[220px]"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Upload SVG, PNG, JPG, or GIF to Supabase Storage. Once you save, the new logo is used everywhere without a rebuild.
                </p>
              </div>
            </div>
          </div>
        </Card>
      );
    }

    if (activeSection === 'general') {
      return (
        <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 tracking-tight">General Settings</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Academy Name</label>
                <Input value={settings.academyName} onChange={(e) => setField('academyName', e.target.value)} placeholder="Omugwo Academy" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Support Email</label>
                <Input type="email" value={settings.supportEmail} onChange={(e) => setField('supportEmail', e.target.value)} placeholder="support@omugwo.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Academy Description</label>
              <textarea
                className="w-full h-32 p-4 bg-gray-50/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-colors"
                placeholder="Tell us about your academy..."
                value={settings.academyDescription}
                onChange={(e) => setField('academyDescription', e.target.value)}
              />
            </div>
          </div>
        </Card>
      );
    }

    if (activeSection === 'profile') {
      return (
        <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 tracking-tight">Admin Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Display Name</label>
              <Input value={profile.name} onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))} placeholder="Your full name" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Email Address</label>
              <Input value={profile.email} disabled />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Role</label>
              <Input value={String(profile.role || '').replace('_', ' ')} disabled />
            </div>
          </div>
        </Card>
      );
    }

    if (activeSection === 'notifications') {
      return (
        <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 tracking-tight">Notification Preferences</h3>
          <div className="space-y-4">
            <ToggleRow label="Admin notifications" description="Receive operational alerts about registrations, payments, and publishing." checked={settings.notificationsEnabled} onChange={(checked) => setField('notificationsEnabled', checked)} />
            <ToggleRow label="Weekly digest" description="Receive a weekly summary of academy activity and growth metrics." checked={settings.weeklyDigestEnabled} onChange={(checked) => setField('weeklyDigestEnabled', checked)} />
            <ToggleRow label="Marketing updates" description="Receive product announcements and internal marketing reminders." checked={settings.marketingEmailsEnabled} onChange={(checked) => setField('marketingEmailsEnabled', checked)} />
          </div>
        </Card>
      );
    }

    if (activeSection === 'security') {
      return (
        <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 tracking-tight">Security & Access</h3>
          <div className="space-y-4">
            <ToggleRow label="Maintenance mode" description="Temporarily signal that the academy is under maintenance." checked={settings.maintenanceMode} onChange={(checked) => setField('maintenanceMode', checked)} />
            <ToggleRow label="Allow new registrations" description="Enable new learners to sign up through the platform." checked={settings.allowNewRegistrations} onChange={(checked) => setField('allowNewRegistrations', checked)} />
            <ToggleRow label="Require email verification" description="Force new accounts to verify their email address before full access." checked={settings.requireEmailVerification} onChange={(checked) => setField('requireEmailVerification', checked)} />
          </div>
        </Card>
      );
    }

    if (activeSection === 'billing') {
      return (
        <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 tracking-tight">Billing Defaults</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Default Currency</label>
              <select
                value={settings.defaultCurrency}
                onChange={(e) => setField('defaultCurrency', e.target.value)}
                className="w-full h-12 px-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="NGN">NGN</option>
                <option value="USD">USD</option>
                <option value="GBP">GBP</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Default Tax Rate (%)</label>
              <Input value={settings.taxRate} onChange={(e) => setField('taxRate', e.target.value)} placeholder="0" />
            </div>
          </div>
        </Card>
      );
    }

    if (activeSection === 'custom-domain') {
      return (
        <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 tracking-tight">Custom Domain</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Primary Domain</label>
              <Input value={settings.customDomain} onChange={(e) => setField('customDomain', e.target.value)} placeholder="academy.yourdomain.com" />
            </div>
            <ToggleRow label="Enforce HTTPS" description="Redirect traffic to secure HTTPS URLs whenever possible." checked={settings.enforceHttps} onChange={(checked) => setField('enforceHttps', checked)} />
          </div>
        </Card>
      );
    }

    if (activeSection === 'integrations') {
      const systemeLogs = integrationsData?.systemeIo?.logs || [];
      const hasSystemeError = systemeLogs[0]?.status === 'error';
      
      return (
        <div className="space-y-6">
          <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${hasSystemeError ? 'bg-red-50 text-red-600' : 'bg-primary-50 text-primary-600'}`}>
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Systeme.io Status</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Marketing automation and course sync bridge.</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => window.location.href = '/admin/integrations/systeme'}
                rightIcon={<ExternalLink className="w-3 h-3" />}
              >
                Advanced Setup
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Connection</p>
                <div className="flex items-center gap-2">
                  {hasSystemeError ? (
                    <><AlertCircle className="w-4 h-4 text-red-500" /><span className="text-sm font-bold text-red-600">Error</span></>
                  ) : (
                    <><CheckCircle2 className="w-4 h-4 text-green-500" /><span className="text-sm font-bold text-green-600">Active</span></>
                  )}
                </div>
              </div>
              <div className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Last Sync</p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  {integrationsData?.systemeIo?.lastCourseSyncAt ? new Date(integrationsData.systemeIo.lastCourseSyncAt).toLocaleDateString() : 'Never'}
                </p>
              </div>
              <div className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Courses Synced</p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  {integrationsData?.systemeIo?.lastSyncSummary?.synced || 0} Products
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Terminal className="w-4 h-4 text-gray-400" />
                <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-tight">Recent Integration Logs</h4>
              </div>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {systemeLogs.length > 0 ? systemeLogs.map((log: any) => (
                  <div key={log.id} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-900/30 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className={`text-sm font-semibold ${log.status === 'error' ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-white'}`}>
                        {log.message}
                      </p>
                      <div className="flex items-center gap-3 text-[10px] text-gray-500 uppercase font-medium">
                        <span>{String(log.type).replace('_', ' ')}</span>
                        <span>•</span>
                        <span>{new Date(log.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                    <span className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      log.status === 'success' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-300' 
                        : 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-300'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                )) : (
                  <div className="text-center py-8 text-sm text-gray-500">No integration activity logged yet.</div>
                )}
              </div>
            </div>
          </Card>
        </div>
      );
    }

    return (
      <Card className="p-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 tracking-tight">Email Setup</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Sender Name</label>
            <Input value={settings.emailSenderName} onChange={(e) => setField('emailSenderName', e.target.value)} placeholder="Omugwo Academy" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Sender Email</label>
            <Input type="email" value={settings.emailSenderAddress} onChange={(e) => setField('emailSenderAddress', e.target.value)} placeholder="support@omugwo.com" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Reply-To Email</label>
            <Input type="email" value={settings.replyToEmail} onChange={(e) => setField('replyToEmail', e.target.value)} placeholder="support@omugwo.com" />
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white">Custom SMTP Configuration</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">If enabled, the platform will use your custom SMTP server instead of Resend.</p>
            </div>
            <button
              type="button"
              onClick={() => setField('useSmtp', !settings.useSmtp)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.useSmtp ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.useSmtp ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>

          {settings.useSmtp && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-50 dark:border-gray-800/50">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">SMTP Host</label>
                  <Input value={settings.smtpHost} onChange={(e) => setField('smtpHost', e.target.value)} placeholder="smtp.example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">SMTP Port</label>
                  <Input value={settings.smtpPort} onChange={(e) => setField('smtpPort', e.target.value)} placeholder="587" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">SMTP Username</label>
                  <Input value={settings.smtpUser} onChange={(e) => setField('smtpUser', e.target.value)} placeholder="user@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">SMTP Password</label>
                  <Input type="password" value={settings.smtpPass} onChange={(e) => setField('smtpPass', e.target.value)} placeholder="••••••••" />
                </div>
                <div className="flex items-center gap-3 md:col-span-2">
                  <input
                    type="checkbox"
                    id="smtpSecure"
                    checked={settings.smtpSecure}
                    onChange={(e) => setField('smtpSecure', e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <label htmlFor="smtpSecure" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Use Secure Connection (SSL/TLS)
                  </label>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-50 dark:border-gray-800/50">
                <Button 
                  variant="outline" 
                  className="w-full md:w-auto" 
                  onClick={handleTestSmtp} 
                  isLoading={isTestingSmtp}
                  leftIcon={<Mail className="w-4 h-4" />}
                >
                  Test SMTP Connection
                </Button>
                <p className="text-[10px] text-gray-400 mt-2 italic">Note: Save your changes before testing to ensure the latest credentials are used.</p>
              </div>
            </div>
          )}
        </div>
      </Card>
    );
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Settings</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your academy configuration</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" leftIcon={<RefreshCw className="w-4 h-4" />} onClick={handleReset}>
            Reset Defaults
          </Button>
          <Button leftIcon={<Save className="w-4 h-4" />} onClick={handleSave} isLoading={isSaving}>
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="lg:col-span-1 space-y-1">
          {sections.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${activeSection === item.id
                ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20'
                : 'text-gray-600 dark:text-gray-400 hover:bg-white/60 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-white'
                }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </aside>

        <div className="lg:col-span-3 space-y-6">
          <Card className="p-5 bg-primary-50/60 dark:bg-primary-900/10 border border-primary-100 dark:border-primary-800/40 shadow-sm">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">{sections.find((s) => s.id === activeSection)?.label}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{summary[activeSection]}</p>
          </Card>

          {isLoading ? (
            <Card className="p-8 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
              <div className="text-sm text-gray-500 dark:text-gray-400">Loading settings...</div>
            </Card>
          ) : (
            renderSection()
          )}

          <Card className="p-6 bg-red-50/30 dark:bg-red-500/5 backdrop-blur-xl border border-red-100 dark:border-red-500/20 shadow-sm">
            <h3 className="text-lg font-bold text-red-900 dark:text-red-400 mb-2 tracking-tight">Danger Zone</h3>
            <p className="text-sm text-red-600 dark:text-red-300/80 mb-6 font-medium">Use these actions carefully. They affect academy-wide behavior.</p>
            <div className="flex flex-col md:flex-row gap-4">
              <Button
                variant="outline"
                onClick={() => setField('maintenanceMode', !settings.maintenanceMode)}
                className="border-red-600 text-red-600 dark:border-red-500 dark:text-red-400 hover:bg-red-600 hover:text-white dark:hover:bg-red-500 dark:hover:text-white transition-colors bg-transparent"
              >
                {settings.maintenanceMode ? 'Disable Maintenance Mode' : 'Enable Maintenance Mode'}
              </Button>
              <Button
                variant="outline"
                onClick={handleReset}
                className="border-red-600 text-red-600 dark:border-red-500 dark:text-red-400 hover:bg-red-600 hover:text-white dark:hover:bg-red-500 dark:hover:text-white transition-colors bg-transparent"
              >
                Reset Settings
              </Button>
            </div>
          </Card>
        </div>
      </div>
      {ConfirmDialog}
    </div>
  );
};
