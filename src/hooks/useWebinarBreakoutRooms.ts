import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface BreakoutRoom {
  id: string;
  webinar_id: string;
  name: string;
  max_participants: number;
  participants: string[];
  is_active: boolean;
  created_at: string;
}

export function useWebinarBreakoutRooms(webinarId: string, isHost: boolean = false) {
  const { user } = useAuthStore();
  const [rooms, setRooms] = useState<BreakoutRoom[]>([]);
  const [currentRoom, setCurrentRoom] = useState<BreakoutRoom | null>(null);

  const fetchRooms = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('webinar_breakout_rooms')
        .select('*')
        .eq('webinar_id', webinarId)
        .eq('is_active', true);

      if (error) throw error;
      setRooms(data || []);

      // Find current user's room
      if (user) {
        const userRoom = (data || []).find(room =>
          room.participants?.includes(user.id)
        );
        setCurrentRoom(userRoom || null);
      }
    } catch (err) {
      console.error('Error fetching breakout rooms:', err);
    }
  }, [webinarId, user]);

  const createRoom = useCallback(async (
    name: string,
    maxParticipants: number = 10
  ): Promise<string | null> => {
    if (!isHost) {
      toast.error('Only hosts can create breakout rooms');
      return null;
    }

    try {
      const { data, error } = await supabase
        .from('webinar_breakout_rooms')
        .insert({
          webinar_id: webinarId,
          name,
          max_participants: maxParticipants,
          participants: [],
          is_active: true,
        })
        .select('id, webinar_id, name, max_participants, participants, is_active, created_at')
        .single();

      if (error) throw error;

      await fetchRooms();
      toast.success(`Room "${name}" created`);
      return data.id;
    } catch (err) {
      console.error('Error creating room:', err);
      toast.error('Failed to create room');
      return null;
    }
  }, [webinarId, isHost, fetchRooms]);

  const joinRoom = useCallback(async (roomId: string) => {
    if (!user) {
      toast.error('Please login to join');
      return;
    }

    try {
      const room = rooms.find(r => r.id === roomId);
      if (!room) return;

      if (room.participants?.length >= room.max_participants) {
        toast.error('Room is full');
        return;
      }

      // Remove from current room first
      if (currentRoom) {
        await leaveRoom(currentRoom.id);
      }

      // Add to new room
      const updatedParticipants = [...(room.participants || []), user.id];
      await supabase
        .from('webinar_breakout_rooms')
        .update({ participants: updatedParticipants })
        .eq('id', roomId);

      await fetchRooms();
      toast.success(`Joined ${room.name}`);
    } catch (err) {
      console.error('Error joining room:', err);
      toast.error('Failed to join room');
    }
  }, [user, rooms, currentRoom, fetchRooms]);

  const leaveRoom = useCallback(async (roomId: string) => {
    if (!user) return;

    try {
      const room = rooms.find(r => r.id === roomId);
      if (!room) return;

      const updatedParticipants = (room.participants || []).filter(
        id => id !== user.id
      );

      await supabase
        .from('webinar_breakout_rooms')
        .update({ participants: updatedParticipants })
        .eq('id', roomId);

      await fetchRooms();
    } catch (err) {
      console.error('Error leaving room:', err);
    }
  }, [user, rooms, fetchRooms]);

  const closeRoom = useCallback(async (roomId: string) => {
    if (!isHost) return;

    try {
      await supabase
        .from('webinar_breakout_rooms')
        .update({ is_active: false })
        .eq('id', roomId);

      await fetchRooms();
      toast.success('Room closed');
    } catch (err) {
      console.error('Error closing room:', err);
    }
  }, [isHost, fetchRooms]);

  const autoAssignParticipants = useCallback(async (roomCount: number) => {
    if (!isHost) return;

    try {
      // Get all webinar attendees
      const { data: attendees } = await supabase
        .from('webinar_registrations')
        .select('user_id')
        .eq('webinar_id', webinarId)
        .eq('attended', true);

      if (!attendees?.length) {
        toast.error('No attendees to assign');
        return;
      }

      // Create rooms
      const newRooms: string[] = [];
      for (let i = 1; i <= roomCount; i++) {
        const roomId = await createRoom(`Room ${i}`, Math.ceil(attendees.length / roomCount));
        if (roomId) newRooms.push(roomId);
      }

      // Shuffle attendees
      const shuffled = [...attendees].sort(() => Math.random() - 0.5);

      // Distribute evenly
      let roomIndex = 0;
      for (const attendee of shuffled) {
        const roomId = newRooms[roomIndex % newRooms.length];
        const room = rooms.find(r => r.id === roomId);
        if (room) {
          await supabase
            .from('webinar_breakout_rooms')
            .update({
              participants: [...(room.participants || []), attendee.user_id],
            })
            .eq('id', roomId);
        }
        roomIndex++;
      }

      await fetchRooms();
      toast.success(`Created ${roomCount} rooms with auto-assigned participants`);
    } catch (err) {
      console.error('Error auto-assigning:', err);
      toast.error('Failed to auto-assign');
    }
  }, [webinarId, isHost, rooms, createRoom, fetchRooms]);

  useEffect(() => {
    fetchRooms();

    const subscription = supabase
      .channel(`breakout_rooms:${webinarId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'webinar_breakout_rooms',
          filter: `webinar_id=eq.${webinarId}`,
        },
        () => {
          fetchRooms();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [webinarId, fetchRooms]);

  return {
    rooms,
    currentRoom,
    createRoom,
    joinRoom,
    leaveRoom,
    closeRoom,
    autoAssignParticipants,
  };
}
