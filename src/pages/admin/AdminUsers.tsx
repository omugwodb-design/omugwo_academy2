import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, MoreVertical, Mail, Ban, CheckCircle,
  Users, UserPlus, Shield, Download, Eye, ShieldAlert,
  ChevronDown, UserX, Crown, Key, AlertTriangle, RefreshCw, X, Send, Copy, Calendar,
  Trash2, Edit, BookOpen, CreditCard, Activity, Clock, MapPin, Phone, Globe, Save
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { useAuthStore } from '../../stores/authStore';
import { supabase } from '../../lib/supabase';
import { User } from '../../types';
import { toast } from 'react-hot-toast';
import { usePrompt } from '../../hooks/usePrompt';

// Role management types
type UserRole = User['role'];

// Extended user type for the table
interface TableUser extends Omit<User, 'role'> {
  role: UserRole;
  avatar?: string | null;
  enrollments?: number;
  totalSpent?: number;
  joinedAt?: string;
  lastActive?: string;
  status?: 'active' | 'inactive' | 'banned';
  loginCount?: number;
  lastLoginAt?: string;
  country?: string;
  phone?: string;
}

export const AdminUsers: React.FC = () => {
  const { user: currentUser } = useAuthStore();
  const isSuperAdmin = currentUser?.role === 'super_admin';

  const [dbUsers, setDbUsers] = useState<TableUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<'all' | UserRole>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive' | 'banned'>('all');
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [isUpdatingRole, setIsUpdatingRole] = useState<string | null>(null);
  const [isBanningUser, setIsBanningUser] = useState<string | null>(null);
  const [showUserDetails, setShowUserDetails] = useState<TableUser | null>(null);
  const [userActivities, setUserActivities] = useState<any>(null);
  const [isLoadingActivities, setIsLoadingActivities] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'enrollments' | 'payments' | 'progress'>('overview');
  const [isEditingUser, setIsEditingUser] = useState(false);
  const [editFormData, setEditFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    role: 'student' as UserRole,
    status: 'active' as 'active' | 'inactive' | 'banned'
  });
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeletingUser, setIsDeletingUser] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('student');
  const [newUserFullName, setNewUserFullName] = useState('');
  const [sendInviteEmail, setSendInviteEmail] = useState(true);
  const [inviteEmails, setInviteEmails] = useState('');
  const [inviteRole, setInviteRole] = useState<UserRole>('student');
  const [inviteMessage, setInviteMessage] = useState('');
  const [isSendingInvites, setIsSendingInvites] = useState(false);
  const [inviteExpiryDays, setInviteExpiryDays] = useState(7);
  const { prompt, PromptDialog } = usePrompt();

  // Fetch users from Supabase with enhanced data
  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Map DB users to TableUser type with enhanced data
      const mappedUsers: TableUser[] = await Promise.all((data || []).map(async (u) => {
        // Get enrollments count for this user
        const { data: enrollments } = await supabase
          .from('enrollments')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', u.id);
        
        // Get total spent for this user
        const { data: payments } = await supabase
          .from('payments')
          .select('amount')
          .eq('user_id', u.id);
        
        const enrollmentCount = enrollments?.length || 0;
        const totalSpent = payments?.reduce((sum, payment) => sum + Number(payment.amount), 0) || 0;
        
        return {
          id: u.id,
          fullName: u.full_name || 'Anonymous',
          email: u.email,
          role: u.role as UserRole,
          avatar: null,
          enrollments: enrollmentCount,
          totalSpent: totalSpent,
          joinedAt: u.created_at,
          lastActive: u.updated_at || u.created_at,
          status: u.status || 'active',
          createdAt: u.created_at,
          loginCount: 0, // Would require tracking logins in a separate table like user_sessions
          lastLoginAt: u.updated_at || u.created_at,
          country: u.country || 'Nigeria',
          phone: u.phone || null
        };
      }));

      setDbUsers(mappedUsers);
    } catch (err) {
      console.error('Error fetching users:', err);
      toast.error('Failed to load users');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdateRole = async (userId: string, newRole: UserRole) => {
    if (!isSuperAdmin && newRole === 'super_admin') {
      toast.error('Only super admins can grant super admin privileges');
      return;
    }

    setIsUpdatingRole(userId);
    try {
      // Update database record
      const { error: dbError } = await supabase
        .from('users')
        .update({ role: newRole })
        .eq('id', userId);

      if (dbError) throw dbError;

      // Update local state
      setDbUsers(prev => prev.map(u =>
        u.id === userId ? { ...u, role: newRole } : u
      ));
      
      toast.success(`Role updated to ${newRole.replace('_', ' ')}`);
    } catch (err) {
      console.error('Error updating role:', err);
      toast.error('Failed to update role. Check permissions.');
    } finally {
      setIsUpdatingRole(null);
    }
  };

  const filteredUsers = dbUsers.filter(user => {
    const matchesSearch = user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const toggleSelectUser = (id: string) => {
    setSelectedUsers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleBanUser = async (userId: string) => {
    if (!isSuperAdmin) {
      toast.error('Only super admins can ban users');
      return;
    }

    setIsBanningUser(userId);
    try {
      const { error } = await supabase
        .from('users')
        .update({ status: 'banned' })
        .eq('id', userId);

      if (error) throw error;

      setDbUsers(prev => prev.map(u =>
        u.id === userId ? { ...u, status: 'banned' } : u
      ));
      
      toast.success('User banned successfully');
    } catch (err) {
      console.error('Error banning user:', err);
      toast.error('Failed to ban user');
    } finally {
      setIsBanningUser(null);
    }
  };

  const handleUnbanUser = async (userId: string) => {
    if (!isSuperAdmin) {
      toast.error('Only super admins can unban users');
      return;
    }

    setIsBanningUser(userId);
    try {
      const { error } = await supabase
        .from('users')
        .update({ status: 'active' })
        .eq('id', userId);

      if (error) throw error;

      setDbUsers(prev => prev.map(u =>
        u.id === userId ? { ...u, status: 'active' } : u
      ));
      
      toast.success('User unbanned successfully');
    } catch (err) {
      console.error('Error unbanning user:', err);
      toast.error('Failed to unban user');
    } finally {
      setIsBanningUser(null);
    }
  };

  const handleCreateUser = async () => {
    if (!newUserEmail || !newUserFullName) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      // Use server-side API endpoint to create user (requires service role key)
      const response = await fetch('/api/admin-create-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: newUserEmail,
          fullName: newUserFullName,
          role: newUserRole,
          sendInvite: sendInviteEmail,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create user');
      }

      // The trigger will automatically create the user record in public.users
      toast.success(sendInviteEmail ? 'User created and invitation sent!' : 'User created successfully');
      setShowAddUserModal(false);
      setNewUserEmail('');
      setNewUserFullName('');
      setNewUserRole('student');
      setSendInviteEmail(true);
      
      // Refresh users list
      fetchUsers();
    } catch (err) {
      console.error('Error creating user:', err);
      toast.error(err instanceof Error ? err.message : 'Failed to create user');
    }
  };

  const handleExportUsers = () => {
    const csvContent = [
      ['Name', 'Email', 'Role', 'Status', 'Enrollments', 'Total Spent', 'Joined Date', 'Country'],
      ...filteredUsers.map(u => [
        u.fullName,
        u.email,
        u.role,
        u.status,
        u.enrollments?.toString() || '0',
        `₦${(u.totalSpent || 0).toLocaleString()}`,
        u.joinedAt ? new Date(u.joinedAt).toLocaleDateString() : 'N/A',
        u.country || 'N/A'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `users_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast.success('Users exported successfully');
  };

  // Fetch user activities (enrollments, payments, progress)
  const fetchUserActivities = async (userId: string) => {
    setIsLoadingActivities(true);
    try {
      // Fetch enrollments
      const { data: enrollments, error: enrollmentsError } = await supabase
        .from('enrollments')
        .select('id, status, enrolled_at, completed_at, progress_percentage, course_id')
        .eq('user_id', userId)
        .order('enrolled_at', { ascending: false });

      if (enrollmentsError) console.error('Enrollments error:', enrollmentsError);

      // Get course details for enrollments
      let enrollmentsWithCourses = [];
      if (enrollments && enrollments.length > 0) {
        const courseIds = [...new Set(enrollments.map(e => e.course_id).filter(Boolean))];
        const { data: courses } = await supabase
          .from('courses')
          .select('id, title, thumbnail_url')
          .in('id', courseIds);
        
        const courseMap = new Map((courses || []).map(c => [c.id, c]));
        enrollmentsWithCourses = enrollments.map(e => ({
          ...e,
          courses: courseMap.get(e.course_id) || null
        }));
      }

      // Fetch payments
      const { data: payments, error: paymentsError } = await supabase
        .from('payments')
        .select('id, amount, currency, status, created_at, course_id')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (paymentsError) console.error('Payments error:', paymentsError);

      // Get course details for payments
      let paymentsWithCourses = [];
      if (payments && payments.length > 0) {
        const paymentCourseIds = [...new Set(payments.map(p => p.course_id).filter(Boolean))];
        const { data: paymentCourses } = await supabase
          .from('courses')
          .select('id, title')
          .in('id', paymentCourseIds);
        
        const paymentCourseMap = new Map((paymentCourses || []).map(c => [c.id, c]));
        paymentsWithCourses = payments.map(p => ({
          ...p,
          courses: paymentCourseMap.get(p.course_id) || null
        }));
      }

      // Fetch lesson progress
      const { data: progress, error: progressError } = await supabase
        .from('lesson_progress')
        .select('id, status, completed_at, lesson_id')
        .eq('user_id', userId)
        .order('completed_at', { ascending: false })
        .limit(20);

      if (progressError) console.error('Progress error:', progressError);

      // Get lesson details
      let progressWithLessons = [];
      if (progress && progress.length > 0) {
        const lessonIds = [...new Set(progress.map(p => p.lesson_id).filter(Boolean))];
        const { data: lessons } = await supabase
          .from('lessons')
          .select('id, title, module_id')
          .in('id', lessonIds);
        
        // Get module and course details
        const moduleIds = [...new Set((lessons || []).map(l => l.module_id).filter(Boolean))];
        const { data: modules } = await supabase
          .from('modules')
          .select('id, course_id')
          .in('id', moduleIds);
        
        const courseIdsFromModules = [...new Set((modules || []).map(m => m.course_id).filter(Boolean))];
        const { data: coursesFromModules } = await supabase
          .from('courses')
          .select('id, title')
          .in('id', courseIdsFromModules);
        
        const lessonMap = new Map((lessons || []).map(l => [l.id, l]));
        const moduleMap = new Map((modules || []).map(m => [m.id, m]));
        const courseMapFromModules = new Map((coursesFromModules || []).map(c => [c.id, c]));
        
        progressWithLessons = progress.map(p => {
          const lesson = lessonMap.get(p.lesson_id);
          const module = lesson ? moduleMap.get(lesson.module_id) : null;
          const course = module ? courseMapFromModules.get(module.course_id) : null;
          return {
            ...p,
            lessons: lesson ? {
              ...lesson,
              modules: module ? {
                ...module,
                courses: course
              } : null
            } : null
          };
        });
      }

      // Fetch quiz responses
      const { data: quizResponses, error: quizError } = await supabase
        .from('quiz_responses')
        .select('id, score, passed, completed_at, quiz_id')
        .eq('user_id', userId)
        .order('completed_at', { ascending: false })
        .limit(10);

      if (quizError) console.error('Quiz error:', quizError);

      // Get quiz details
      let quizResponsesWithDetails = [];
      if (quizResponses && quizResponses.length > 0) {
        const quizIds = [...new Set(quizResponses.map(q => q.quiz_id).filter(Boolean))];
        const { data: quizzes } = await supabase
          .from('quizzes')
          .select('id, title, course_id')
          .in('id', quizIds);
        
        const quizCourseIds = [...new Set((quizzes || []).map(q => q.course_id).filter(Boolean))];
        const { data: quizCourses } = await supabase
          .from('courses')
          .select('id, title')
          .in('id', quizCourseIds);
        
        const quizMap = new Map((quizzes || []).map(q => [q.id, q]));
        const quizCourseMap = new Map((quizCourses || []).map(c => [c.id, c]));
        
        quizResponsesWithDetails = quizResponses.map(q => {
          const quiz = quizMap.get(q.quiz_id);
          return {
            ...q,
            quizzes: quiz ? {
              ...quiz,
              courses: quizCourseMap.get(quiz.course_id) || null
            } : null
          };
        });
      }

      setUserActivities({
        enrollments: enrollmentsWithCourses,
        payments: paymentsWithCourses,
        progress: progressWithLessons,
        quizResponses: quizResponsesWithDetails
      });
    } catch (err) {
      console.error('Error fetching user activities:', err);
      toast.error('Failed to load user activities');
    } finally {
      setIsLoadingActivities(false);
    }
  };

  // Open user details modal and fetch activities
  const openUserDetails = (user: TableUser) => {
    setShowUserDetails(user);
    setActiveTab('overview');
    setIsEditingUser(false);
    setEditFormData({
      fullName: user.fullName,
      email: user.email,
      phone: user.phone || '',
      country: user.country || '',
      role: user.role,
      status: user.status || 'active'
    });
    fetchUserActivities(user.id);
  };

  // Handle edit user
  const handleEditUser = async () => {
    if (!showUserDetails) return;
    setIsSavingEdit(true);
    try {
      // Update public.users table
      const { error: dbError } = await supabase
        .from('users')
        .update({
          full_name: editFormData.fullName,
          email: editFormData.email,
          phone: editFormData.phone,
          country: editFormData.country,
          role: editFormData.role,
          status: editFormData.status,
          updated_at: new Date().toISOString()
        })
        .eq('id', showUserDetails.id);

      if (dbError) throw dbError;

      // Update auth user via API
      const response = await fetch(`/api/admin-update-user?userId=${showUserDetails.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: editFormData.email,
          fullName: editFormData.fullName,
          role: editFormData.role
        })
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Failed to update auth user');
      }

      // Update local state
      setDbUsers(prev => prev.map(u =>
        u.id === showUserDetails.id ? {
          ...u,
          fullName: editFormData.fullName,
          email: editFormData.email,
          phone: editFormData.phone,
          country: editFormData.country,
          role: editFormData.role,
          status: editFormData.status
        } : u
      ));

      setShowUserDetails(prev => prev ? {
        ...prev,
        fullName: editFormData.fullName,
        email: editFormData.email,
        phone: editFormData.phone,
        country: editFormData.country,
        role: editFormData.role,
        status: editFormData.status
      } : null);

      setIsEditingUser(false);
      toast.success('User updated successfully');
    } catch (err) {
      console.error('Error updating user:', err);
      toast.error(err instanceof Error ? err.message : 'Failed to update user');
    } finally {
      setIsSavingEdit(false);
    }
  };

  // Handle delete user
  const handleDeleteUser = async () => {
    if (!showUserDetails) return;
    setIsDeletingUser(true);
    try {
      // Delete from auth via API (this will cascade delete public.users via trigger)
      const response = await fetch(`/api/admin-delete-user?userId=${showUserDetails.id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Failed to delete user');
      }

      // Remove from local state
      setDbUsers(prev => prev.filter(u => u.id !== showUserDetails.id));
      setShowUserDetails(null);
      setShowDeleteConfirm(false);
      toast.success('User deleted successfully');
    } catch (err) {
      console.error('Error deleting user:', err);
      toast.error(err instanceof Error ? err.message : 'Failed to delete user');
    } finally {
      setIsDeletingUser(false);
    }
  };

  const handleSendInvites = async () => {
    if (!inviteEmails.trim()) {
      toast.error('Please enter at least one email address');
      return;
    }

    setIsSendingInvites(true);
    try {
      const emails = inviteEmails.split(',').map(email => email.trim()).filter(email => email);
      const expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + inviteExpiryDays);

      // Create invite records in database
      const invites = emails.map(email => ({
        email,
        role: inviteRole,
        invited_by: currentUser?.id,
        message: inviteMessage,
        expires_at: expiryDate.toISOString(),
        token: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
      }));

      const { error: insertError } = await supabase
        .from('user_invites')
        .insert(invites);

      if (insertError) throw insertError;

      // In a real app, you would send emails here
      // For now, we'll just copy the invite links to clipboard
      const inviteLinks = emails.map(email => {
        const token = invites.find(inv => inv.email === email)?.token;
        return `${window.location.origin}/invite?token=${token}&email=${encodeURIComponent(email)}`;
      });

      const allLinks = inviteLinks.join('\n');
      await navigator.clipboard.writeText(allLinks);

      toast.success(`Invitation links copied to clipboard! (${emails.length} invites)`);
      setShowInviteModal(false);
      setInviteEmails('');
      setInviteMessage('');
      setInviteRole('student');
      setInviteExpiryDays(7);
    } catch (err) {
      console.error('Error sending invites:', err);
      toast.error('Failed to send invitations');
    } finally {
      setIsSendingInvites(false);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Users</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage user accounts and permissions</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            leftIcon={<Download className="w-4 h-4" />} 
            className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md"
            onClick={handleExportUsers}
            disabled={filteredUsers.length === 0}
          >
            Export ({filteredUsers.length})
          </Button>
          <Button 
            leftIcon={<UserPlus className="w-4 h-4" />}
            onClick={() => setShowAddUserModal(true)}
          >
            Add User
          </Button>
          <Button 
            variant="outline" 
            leftIcon={<Send className="w-4 h-4" />}
            onClick={() => setShowInviteModal(true)}
          >
            Invite Users
          </Button>
          <Button 
            variant="outline" 
            leftIcon={<RefreshCw className="w-4 h-4" />}
            onClick={fetchUsers}
            disabled={isLoading}
          >
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="p-5 flex flex-col justify-between relative overflow-hidden group bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 hover:-translate-y-1 transition duration-300 shadow-sm hover:shadow-xl">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-5 rounded-bl-full group-hover:scale-150 transition duration-500" />
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-500/20 rounded-2xl flex items-center justify-center text-primary-600 dark:text-primary-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{dbUsers.length}</p>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">Total Users</p>
            </div>
          </div>
        </Card>
        <Card className="p-5 flex flex-col justify-between relative overflow-hidden group bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 hover:-translate-y-1 transition duration-300 shadow-sm hover:shadow-xl">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-5 rounded-bl-full group-hover:scale-150 transition duration-500" />
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{dbUsers.filter(u => u.role === 'student').length}</p>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">Students</p>
            </div>
          </div>
        </Card>
        <Card className="p-5 flex flex-col justify-between relative overflow-hidden group bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 hover:-translate-y-1 transition duration-300 shadow-sm hover:shadow-xl">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-5 rounded-bl-full group-hover:scale-150 transition duration-500" />
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-500/20 rounded-2xl flex items-center justify-center text-green-600 dark:text-green-400">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{dbUsers.filter(u => u.role === 'instructor').length}</p>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">Instructors</p>
            </div>
          </div>
        </Card>
        <Card className="p-5 flex flex-col justify-between relative overflow-hidden group bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 hover:-translate-y-1 transition duration-300 shadow-sm hover:shadow-xl">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-5 rounded-bl-full group-hover:scale-150 transition duration-500" />
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-500/20 rounded-2xl flex items-center justify-center text-yellow-600 dark:text-yellow-400">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{dbUsers.filter(u => u.status === 'active').length}</p>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">Active Users</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 mb-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide shrink-0">
            {(['all', 'student', 'instructor', 'admin', 'super_admin'] as const).map((role) => (
              <button
                key={role}
                onClick={() => setFilterRole(role)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-300 ${filterRole === role
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
              >
                {role === 'all' ? 'All Roles' : (
                  <span className="flex items-center gap-1">
                    {role === 'super_admin' && <Crown className="w-3 h-3" />}
                    {role === 'admin' && <Shield className="w-3 h-3" />}
                    {role === 'instructor' && <Key className="w-3 h-3" />}
                    {role.charAt(0).toUpperCase() + role.slice(1).replace('_', ' ')}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide shrink-0">
            {(['all', 'active', 'inactive', 'banned'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-300 ${filterStatus === status
                  ? status === 'banned' ? 'bg-red-600 text-white' :
                    status === 'active' ? 'bg-green-600 text-white' :
                    'bg-gray-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
              >
                {status === 'all' ? 'All Status' : (
                  <span className="flex items-center gap-1">
                    {status === 'banned' && <Ban className="w-3 h-3" />}
                    {status === 'active' && <CheckCircle className="w-3 h-3" />}
                    {status === 'inactive' && <AlertTriangle className="w-3 h-3" />}
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Users Table */}
      <Card className="overflow-hidden bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50/80 dark:bg-gray-800/80 border-b border-gray-100 dark:border-gray-800">
                <tr>
                  <th className="px-5 py-4 text-left">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800 accent-primary-600"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedUsers(new Set(dbUsers.map(u => u.id)));
                        } else {
                          setSelectedUsers(new Set());
                        }
                      }}
                    />
                  </th>
                  <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                  <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Role</th>
                  <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Enrollments</th>
                  <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Spent</th>
                  <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Joined</th>
                  <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Country</th>
                  <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-5 py-4">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800 accent-primary-600"
                        checked={selectedUsers.has(user.id)}
                        onChange={() => toggleSelectUser(user.id)}
                      />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <Avatar src={user.avatar || undefined} name={user.fullName} />
                        <div>
                          <p className="font-bold text-sm text-gray-900 dark:text-white mb-0.5">{user.fullName}</p>
                          <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Badge variant={
                          user.role === 'super_admin' ? 'error' :
                            user.role === 'admin' ? 'warning' :
                              user.role === 'instructor' ? 'info' : 'default'
                        }>
                          {user.role?.replace('_', ' ')}
                        </Badge>

                        {isSuperAdmin && (
                          <div className="relative group/role">
                            <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded text-gray-400">
                              <ChevronDown className="w-3 h-3" />
                            </button>
                            <div className="absolute left-0 mt-1 hidden group-hover/role:block bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50 min-w-[140px]">
                              {(['student', 'instructor', 'admin', 'super_admin'] as UserRole[]).map(r => (
                                <button
                                  key={r}
                                  onClick={() => handleUpdateRole(user.id, r)}
                                  disabled={isUpdatingRole === user.id}
                                  className={`w-full text-left px-3 py-2 text-xs hover:bg-primary-50 dark:hover:bg-primary-900/30 first:rounded-t-lg last:rounded-b-lg disabled:opacity-50 text-gray-700 dark:text-gray-300 ${user.role === r ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-bold' : ''
                                    }`}
                                >
                                  {r.replace('_', ' ')}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-gray-600 dark:text-gray-300">{user.enrollments}</td>
                    <td className="px-5 py-4 text-sm font-bold text-green-600 dark:text-green-400">₦{(user.totalSpent || 0).toLocaleString()}</td>
                    <td className="px-5 py-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                      {user.joinedAt ? new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={
                        user.status === 'active' ? 'success' :
                        user.status === 'banned' ? 'error' : 'warning'
                      }>
                        <span className="flex items-center gap-1">
                          {user.status === 'active' && <CheckCircle className="w-3 h-3" />}
                          {user.status === 'banned' && <Ban className="w-3 h-3" />}
                          {user.status === 'inactive' && <AlertTriangle className="w-3 h-3" />}
                          {user.status}
                        </span>
                      </Badge>
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                      {user.country || 'N/A'}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button 
                          className="p-2 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl text-gray-500 dark:text-gray-400 transition-colors tooltip" 
                          title="View details"
                          onClick={() => openUserDetails(user)}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          className="p-2 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl text-gray-500 dark:text-gray-400 transition-colors tooltip" 
                          title="Send email"
                          onClick={async () => {
                            const message = await prompt({
                              title: 'Send Email',
                              description: 'Enter your message to the user:',
                              placeholder: 'Type your message here...',
                            });
                            if (!message) return;
                            try {
                              const res = await fetch('/api/send-email', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                  to: user.email,
                                  subject: 'Message from Omugwo Academy Admin',
                                  text: message,
                                  html: `<p>${message.replace(/\n/g, '</p><p>')}</p>`
                                })
                              });
                              if (res.ok) toast.success('Email sent successfully');
                              else throw new Error('Failed to send email');
                            } catch (err) {
                              toast.error('Failed to send email');
                            }
                          }}
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                        {isSuperAdmin && (
                          <button 
                            className="p-2 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 rounded-xl text-red-500 transition-colors tooltip" 
                            title={user.status === 'banned' ? 'Unban user' : 'Ban user'}
                            onClick={() => user.status === 'banned' ? handleUnbanUser(user.id) : handleBanUser(user.id)}
                            disabled={isBanningUser === user.id}
                          >
                            {user.status === 'banned' ? <CheckCircle className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {!isLoading && filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No users found</p>
          </div>
        )}
      </Card>

      {/* User Details Modal - Comprehensive CRUD View */}
      {showUserDetails && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar src={showUserDetails.avatar || undefined} name={showUserDetails.fullName} size="lg" />
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    {isEditingUser ? 'Edit User' : showUserDetails.fullName}
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400">{showUserDetails.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {isSuperAdmin && !isEditingUser && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Edit className="w-4 h-4" />}
                      onClick={() => setIsEditingUser(true)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Trash2 className="w-4 h-4" />}
                      className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                      onClick={() => setShowDeleteConfirm(true)}
                    >
                      Delete
                    </Button>
                  </>
                )}
                <button
                  onClick={() => {
                    setShowUserDetails(null);
                    setIsEditingUser(false);
                  }}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Delete Confirmation */}
            <AnimatePresence>
              {showDeleteConfirm && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/50 flex items-center justify-center z-10 p-4"
                >
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full">
                    <div className="flex items-center gap-3 text-red-600 mb-4">
                      <AlertTriangle className="w-6 h-6" />
                      <h3 className="text-lg font-bold">Delete User</h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      Are you sure you want to delete <strong>{showUserDetails.fullName}</strong>? This action cannot be undone and will remove all associated data including enrollments, progress, and payment history.
                    </p>
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => setShowDeleteConfirm(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        className="flex-1 bg-red-600 hover:bg-red-700"
                        onClick={handleDeleteUser}
                        disabled={isDeletingUser}
                      >
                        {isDeletingUser ? 'Deleting...' : 'Delete User'}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {isEditingUser ? (
                /* Edit Form */
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Name
                      </label>
                      <Input
                        value={editFormData.fullName}
                        onChange={(e) => setEditFormData({ ...editFormData, fullName: e.target.value })}
                        placeholder="Enter full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email
                      </label>
                      <Input
                        type="email"
                        value={editFormData.email}
                        onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                        placeholder="Enter email"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone
                      </label>
                      <Input
                        value={editFormData.phone}
                        onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                        placeholder="Enter phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Country
                      </label>
                      <Input
                        value={editFormData.country}
                        onChange={(e) => setEditFormData({ ...editFormData, country: e.target.value })}
                        placeholder="Enter country"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Role
                      </label>
                      <select
                        value={editFormData.role}
                        onChange={(e) => setEditFormData({ ...editFormData, role: e.target.value as UserRole })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="student">Student</option>
                        <option value="instructor">Instructor</option>
                        <option value="admin">Admin</option>
                        <option value="super_admin">Super Admin</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Status
                      </label>
                      <select
                        value={editFormData.status}
                        onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value as any })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="banned">Banned</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Button
                      onClick={handleEditUser}
                      disabled={isSavingEdit}
                      className="flex-1"
                    >
                      {isSavingEdit ? 'Saving...' : 'Save Changes'}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsEditingUser(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                /* Tabs and Content */
                <>
                  {/* Tabs */}
                  <div className="border-b border-gray-200 dark:border-gray-800 px-6">
                    <div className="flex gap-1">
                      {[
                        { id: 'overview', label: 'Overview', icon: Activity },
                        { id: 'enrollments', label: 'Enrollments', icon: BookOpen },
                        { id: 'payments', label: 'Payments', icon: CreditCard },
                        { id: 'progress', label: 'Progress', icon: Clock }
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id as any)}
                          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                            activeTab === tab.id
                              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                              : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                          }`}
                        >
                          <tab.icon className="w-4 h-4" />
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tab Content */}
                  <div className="p-6">
                    {isLoadingActivities ? (
                      <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                      </div>
                    ) : (
                      <>
                        {/* Overview Tab */}
                        {activeTab === 'overview' && (
                          <div className="space-y-6">
                            {/* User Info Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                                  <Shield className="w-4 h-4" />
                                  <span className="text-xs font-medium">Role</span>
                                </div>
                                <Badge variant={
                                  showUserDetails.role === 'super_admin' ? 'error' :
                                  showUserDetails.role === 'admin' ? 'warning' :
                                  showUserDetails.role === 'instructor' ? 'info' : 'default'
                                }>
                                  {showUserDetails.role?.replace('_', ' ')}
                                </Badge>
                              </div>
                              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                                  <CheckCircle className="w-4 h-4" />
                                  <span className="text-xs font-medium">Status</span>
                                </div>
                                <Badge variant={
                                  showUserDetails.status === 'active' ? 'success' :
                                  showUserDetails.status === 'banned' ? 'error' : 'warning'
                                }>
                                  {showUserDetails.status}
                                </Badge>
                              </div>
                              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                                  <MapPin className="w-4 h-4" />
                                  <span className="text-xs font-medium">Country</span>
                                </div>
                                <p className="font-medium text-gray-900 dark:text-white">{showUserDetails.country || 'N/A'}</p>
                              </div>
                              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                                  <Phone className="w-4 h-4" />
                                  <span className="text-xs font-medium">Phone</span>
                                </div>
                                <p className="font-medium text-gray-900 dark:text-white">{showUserDetails.phone || 'N/A'}</p>
                              </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                                <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{userActivities?.enrollments?.length || 0}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Enrollments</p>
                              </div>
                              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                                <p className="text-2xl font-bold text-green-600 dark:text-green-400">N{(userActivities?.payments?.reduce((sum, p) => sum + Number(p.amount), 0) || 0).toLocaleString()}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Total Spent</p>
                              </div>
                              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{userActivities?.progress?.length || 0}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Lessons Completed</p>
                              </div>
                              <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
                                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{userActivities?.quizResponses?.filter(q => q.passed)?.length || 0}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Quizzes Passed</p>
                              </div>
                            </div>

                            {/* Timeline */}
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Activity Timeline</h4>
                              <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm">
                                  <Calendar className="w-4 h-4 text-gray-400" />
                                  <span className="text-gray-500 dark:text-gray-400">Joined:</span>
                                  <span className="font-medium text-gray-900 dark:text-white">
                                    {showUserDetails.joinedAt ? new Date(showUserDetails.joinedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'N/A'}
                                  </span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                  <Clock className="w-4 h-4 text-gray-400" />
                                  <span className="text-gray-500 dark:text-gray-400">Last Active:</span>
                                  <span className="font-medium text-gray-900 dark:text-white">
                                    {showUserDetails.lastActive ? new Date(showUserDetails.lastActive).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'N/A'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Enrollments Tab */}
                        {activeTab === 'enrollments' && (
                          <div className="space-y-4">
                            {userActivities?.enrollments?.length > 0 ? (
                              <div className="space-y-3">
                                {userActivities.enrollments.map((enrollment: any) => (
                                  <div key={enrollment.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                    <div className="flex items-center gap-4">
                                      {enrollment.courses?.thumbnail_url && (
                                        <img src={enrollment.courses.thumbnail_url} alt="" className="w-12 h-12 rounded-lg object-cover" />
                                      )}
                                      <div>
                                        <p className="font-medium text-gray-900 dark:text-white">{enrollment.courses?.title || 'Unknown Course'}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                          Enrolled: {new Date(enrollment.enrolled_at).toLocaleDateString()}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                      <div className="text-right">
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{enrollment.progress_percentage || 0}%</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Progress</p>
                                      </div>
                                      <Badge variant={enrollment.status === 'active' ? 'success' : enrollment.status === 'completed' ? 'info' : 'default'}>
                                        {enrollment.status}
                                      </Badge>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                                <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                <p>No enrollments found</p>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Payments Tab */}
                        {activeTab === 'payments' && (
                          <div className="space-y-4">
                            {userActivities?.payments?.length > 0 ? (
                              <div className="space-y-3">
                                {userActivities.payments.map((payment: any) => (
                                  <div key={payment.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                    <div>
                                      <p className="font-medium text-gray-900 dark:text-white">{payment.courses?.title || 'Course Purchase'}</p>
                                      <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {new Date(payment.created_at).toLocaleDateString()}
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                      <p className="font-bold text-green-600 dark:text-green-400">
                                        N{Number(payment.amount).toLocaleString()}
                                      </p>
                                      <Badge variant={payment.status === 'completed' ? 'success' : payment.status === 'pending' ? 'warning' : 'error'}>
                                        {payment.status}
                                      </Badge>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                                <CreditCard className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                <p>No payments found</p>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Progress Tab */}
                        {activeTab === 'progress' && (
                          <div className="space-y-4">
                            {userActivities?.progress?.length > 0 ? (
                              <div className="space-y-3">
                                {userActivities.progress.map((prog: any) => (
                                  <div key={prog.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                    <div>
                                      <p className="font-medium text-gray-900 dark:text-white">{prog.lessons?.title || 'Lesson'}</p>
                                      <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {prog.lessons?.modules?.courses?.title || 'Unknown Course'}
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                      <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {prog.completed_at ? new Date(prog.completed_at).toLocaleDateString() : 'In Progress'}
                                      </p>
                                      <Badge variant={prog.status === 'completed' ? 'success' : 'warning'}>
                                        {prog.status}
                                      </Badge>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                                <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                <p>No progress records found</p>
                              </div>
                            )}

                            {/* Quiz Results */}
                            {userActivities?.quizResponses?.length > 0 && (
                              <div className="mt-6">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Quiz Results</h4>
                                <div className="space-y-3">
                                  {userActivities.quizResponses.map((quiz: any) => (
                                    <div key={quiz.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                      <div>
                                        <p className="font-medium text-gray-900 dark:text-white">{quiz.quizzes?.title || 'Quiz'}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                          {quiz.quizzes?.courses?.title || 'Unknown Course'}
                                        </p>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <p className="font-bold text-gray-900 dark:text-white">{quiz.score}%</p>
                                        <Badge variant={quiz.passed ? 'success' : 'error'}>
                                          {quiz.passed ? 'Passed' : 'Failed'}
                                        </Badge>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Add New User</h2>
                <button
                  onClick={() => setShowAddUserModal(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <Input
                  value={newUserFullName}
                  onChange={(e) => setNewUserFullName(e.target.value)}
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <Input
                  type="email"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Role
                </label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="student">Student</option>
                  <option value="instructor">Instructor</option>
                  {isSuperAdmin && <option value="admin">Admin</option>}
                  {isSuperAdmin && <option value="super_admin">Super Admin</option>}
                </select>
              </div>
              
              {/* Send Invitation Checkbox */}
              <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <input
                  type="checkbox"
                  id="sendInvite"
                  checked={sendInviteEmail}
                  onChange={(e) => setSendInviteEmail(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800 accent-primary-600"
                />
                <div className="flex-1">
                  <label htmlFor="sendInvite" className="text-sm font-medium text-gray-900 dark:text-white cursor-pointer">
                    Send invitation email
                  </label>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    User will receive an email with a magic link to set up their account and password
                  </p>
                </div>
              </div>
              
              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleCreateUser}
                  disabled={!newUserEmail || !newUserFullName}
                  className="flex-1"
                >
                  Create User
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowAddUserModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    {/* Invite Users Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Invite Users</h2>
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Addresses
                </label>
                <textarea
                  value={inviteEmails}
                  onChange={(e) => setInviteEmails(e.target.value)}
                  placeholder="Enter email addresses (comma-separated)"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                  rows={3}
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Separate multiple emails with commas
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Default Role
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="student">Student</option>
                  <option value="instructor">Instructor</option>
                  {isSuperAdmin && <option value="admin">Admin</option>}
                  {isSuperAdmin && <option value="super_admin">Super Admin</option>}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Invite Expiry
                </label>
                <select
                  value={inviteExpiryDays}
                  onChange={(e) => setInviteExpiryDays(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value={3}>3 days</option>
                  <option value={7}>7 days</option>
                  <option value={14}>14 days</option>
                  <option value={30}>30 days</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Personal Message (Optional)
                </label>
                <textarea
                  value={inviteMessage}
                  onChange={(e) => setInviteMessage(e.target.value)}
                  placeholder="Add a personal message to the invitation..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                  rows={3}
                />
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Send className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">How it works:</h4>
                    <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                      <li>• Invitation links will be copied to your clipboard</li>
                      <li>• Share the links with your invitees via email or messaging</li>
                      <li>• Links expire after the selected time period</li>
                      <li>• Users will be assigned the selected role upon signup</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleSendInvites}
                  disabled={!inviteEmails.trim() || isSendingInvites}
                  className="flex-1"
                  leftIcon={<Send className="w-4 h-4" />}
                >
                  {isSendingInvites ? 'Creating Invites...' : 'Send Invites'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowInviteModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {PromptDialog}
    </div>
  );
};
