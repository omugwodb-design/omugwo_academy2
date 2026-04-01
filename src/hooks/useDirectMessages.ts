import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface DirectMessage {
  id: string;
  sender_id: string;
  recipient_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
  sender?: {
    full_name: string;
    avatar_url: string;
  };
}

export interface Conversation {
  userId: string;
  userName: string;
  userAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export function useDirectMessages() {
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<DirectMessage[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch conversations
  const fetchConversations = useCallback(async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      // Get all messages where user is sender or recipient
      const { data, error } = await supabase
        .from('direct_messages')
        .select(`
          *,
          sender:sender_id (full_name, avatar_url)
        `)
        .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Group by conversation partner
      const conversationMap = new Map<string, Conversation>();

      (data || []).forEach((msg: any) => {
        const partnerId = msg.sender_id === user.id ? msg.recipient_id : msg.sender_id;
        const partnerName = msg.sender_id === user.id ? 'You' : (msg.sender?.[0]?.full_name || 'User');
        const partnerAvatar = msg.sender?.[0]?.avatar_url || '';

        if (!conversationMap.has(partnerId)) {
          conversationMap.set(partnerId, {
            userId: partnerId,
            userName: partnerName,
            userAvatar: partnerAvatar,
            lastMessage: msg.content,
            lastMessageTime: msg.created_at,
            unreadCount: msg.sender_id !== user.id && !msg.is_read ? 1 : 0,
          });
        } else {
          const conv = conversationMap.get(partnerId)!;
          if (msg.sender_id !== user.id && !msg.is_read) {
            conv.unreadCount++;
          }
        }
      });

      setConversations(Array.from(conversationMap.values()));
    } catch (err) {
      console.error('Error fetching conversations:', err);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  // Fetch messages with specific user
  const fetchMessages = useCallback(async (otherUserId: string) => {
    if (!user) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('direct_messages')
        .select(`
          *,
          sender:sender_id (full_name, avatar_url)
        `)
        .or(`and(sender_id.eq.${user.id},recipient_id.eq.${otherUserId}),and(sender_id.eq.${otherUserId},recipient_id.eq.${user.id})`)
        .order('created_at', { ascending: true });

      if (error) throw error;

      const formattedData = (data || []).map(msg => ({
        ...msg,
        sender: msg.sender?.[0] || null,
      }));

      setMessages(formattedData);

      // Mark messages as read
      const unreadMessages = formattedData.filter(
        msg => msg.recipient_id === user.id && !msg.is_read
      );

      if (unreadMessages.length > 0) {
        await supabase
          .from('direct_messages')
          .update({ is_read: true })
          .in(
            'id',
            unreadMessages.map(msg => msg.id)
          );
      }
    } catch (err) {
      console.error('Error fetching messages:', err);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  // Send message
  const sendMessage = useCallback(async (recipientId: string, content: string) => {
    if (!user) {
      toast.error('Please login to send messages');
      return;
    }

    try {
      const { error } = await supabase
        .from('direct_messages')
        .insert({
          sender_id: user.id,
          recipient_id: recipientId,
          content,
          is_read: false,
        });

      if (error) throw error;

      await fetchMessages(recipientId);
      await fetchConversations();
    } catch (err) {
      console.error('Error sending message:', err);
      toast.error('Failed to send message');
    }
  }, [user, fetchMessages, fetchConversations]);

  useEffect(() => {
    fetchConversations();

    if (!user) return;

    // Subscribe to new messages
    const subscription = supabase
      .channel(`direct_messages:${user.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'direct_messages',
          filter: `recipient_id=eq.${user.id}`,
        },
        () => {
          fetchConversations();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [user, fetchConversations]);

  return {
    messages,
    conversations,
    isLoading,
    fetchMessages,
    sendMessage,
    refreshConversations: fetchConversations,
  };
}
