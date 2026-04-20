import { supabase } from "../../lib/supabase";

export interface Community {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  banner_url?: string;
  course_id?: string;
  status: 'active' | 'archived' | 'draft';
  access_type: 'open' | 'course_based' | 'invite_only' | 'approval_based';
  memberCount?: number;
  postCount?: number;
  createdAt: string;
}

const getProfilesByIds = async (userIds: (string | null | undefined)[]) => {
  const ids = Array.from(new Set((userIds || []).filter(Boolean))) as string[];
  if (ids.length === 0) return new Map<string, any>();

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, avatar_url, role")
    .in("id", ids);
  if (error) throw error;

  const map = new Map<string, any>();
  (data || []).forEach((p: any) => {
    map.set(p.id, p);
  });

  const missing = ids.filter((id) => !map.has(id));
  if (missing.length > 0) {
    const { data: usersData } = await supabase
      .from("users")
      .select("id, full_name, role")
      .in("id", missing);
    (usersData || []).forEach((u: any) => {
      map.set(String(u.id), u);
    });
  }
  return map;
};

//  Communities 

export const getCommunities = async () => {
  const { data, error } = await supabase
    .from("communities")
    .select("*, spaces:community_spaces(count), members:community_members(count)")
    .order("name", { ascending: true });
  if (error) throw error;
  return (data || []).map((c: any) => ({
    ...c,
    spaceCount: c.spaces?.[0]?.count || 0,
    memberCount: c.members?.[0]?.count || 0,
  }));
};

export const getCommunity = async (id: string) => {
  const { data, error } = await supabase
    .from("communities")
    .select("*, spaces:community_spaces(*)")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
};

export const createCommunity = async (community: Partial<Community>) => {
  const { data, error } = await supabase
    .from("communities")
    .insert({ ...community, created_at: new Date().toISOString() })
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const updateCommunity = async (id: string, updates: Partial<Community>) => {
  const { data, error } = await supabase
    .from("communities")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const archiveCommunity = async (id: string) => {
  return updateCommunity(id, { status: 'archived' });
};

//  Spaces 

export const getSpaces = async (communityId?: string) => {
  let query = supabase
    .from("community_spaces")
    .select("*, members:community_space_members(count), posts:community_posts(count)")
    .order("name", { ascending: true });
  
  if (communityId) query = query.eq("community_id", communityId);
  
  const { data, error } = await query;
  if (error) throw error;
  return (data || []).map((s: any) => ({
    ...s,
    memberCount: s.members?.[0]?.count || 0,
    postCount: s.posts?.[0]?.count || 0,
  }));
};

export const getSpace = async (spaceId: string) => {
  const { data, error } = await supabase
    .from("community_spaces")
    .select("*")
    .eq("id", spaceId)
    .single();
  if (error) throw error;
  return data;
};

export const joinSpace = async (spaceId: string, userId: string) => {
  const { error } = await supabase
    .from("community_space_members")
    .upsert({ space_id: spaceId, user_id: userId, joined_at: new Date().toISOString() }, { onConflict: "space_id,user_id" });
  if (error) throw error;
};

export const leaveSpace = async (spaceId: string, userId: string) => {
  const { error } = await supabase
    .from("community_space_members")
    .delete()
    .eq("space_id", spaceId)
    .eq("user_id", userId);
  if (error) throw error;
};

export const getUserJoinedSpaceIds = async (userId: string) => {
  const { data, error } = await supabase
    .from("community_space_members")
    .select("space_id")
    .eq("user_id", userId);
  if (error) throw error;
  return (data || []).map((r: any) => String(r.space_id));
};

//  Posts 

export const getPosts = async (filters?: {
  spaceId?: string;
  search?: string;
  sortBy?: "recent" | "popular" | "trending";
  limit?: number;
  offset?: number;
}) => {
  let query = supabase
    .from("community_posts")
    .select("*, space:community_spaces(id, name, icon, color), likes:community_likes(count), comments:community_comments(count)")
    .order("created_at", { ascending: false });

  if (filters?.spaceId) query = query.eq("space_id", filters.spaceId);
  if (filters?.search) query = query.ilike("content", `%${filters.search}%`);
  if (filters?.limit) query = query.limit(filters.limit);
  if (filters?.offset) query = query.range(filters.offset, filters.offset + (filters.limit || 20) - 1);

  const { data, error } = await query;
  if (error) throw error;

  const profileMap = await getProfilesByIds((data || []).map((p: any) => p.user_id));

  return (data || []).map((p: any) => ({
    ...p,
    author: profileMap.get(p.user_id) || null,
    likesCount: p.likes?.[0]?.count || 0,
    commentsCount: p.comments?.[0]?.count || 0,
  }));
};

export const getPost = async (postId: string) => {
  const { data, error } = await supabase
    .from("community_posts")
    .select("*, comments:community_comments(*)")
    .eq("id", postId)
    .single();
  if (error) throw error;

  const commentUserIds = (data?.comments || []).map((c: any) => c.user_id);
  const profileMap = await getProfilesByIds([data?.user_id, ...commentUserIds]);

  return {
    ...data,
    author: profileMap.get(data?.user_id) || null,
    comments: (data?.comments || []).map((c: any) => ({
      ...c,
      author: profileMap.get(c.user_id) || null,
    })),
  };
};

export const createPost = async (post: {
  space_id: string;
  user_id: string;
  content: string;
  images?: string[];
  tags?: string[];
}) => {
  const { data, error } = await supabase
    .from("community_posts")
    .insert({
      ...post,
      is_anonymous: false,
      created_at: new Date().toISOString(),
    })
    .select("*")
    .single();
  if (error) throw error;

  const profileMap = await getProfilesByIds([data?.user_id]);

  // Award points for posting
  if (post.user_id) {
    await awardPoints(post.user_id, 5, "Created a post");
  }

  return {
    ...data,
    author: profileMap.get(data?.user_id) || null,
  };
};

export const updatePost = async (postId: string, updates: Record<string, any>) => {
  const { data, error } = await supabase
    .from("community_posts")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", postId)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deletePost = async (postId: string) => {
  const { error } = await supabase.from("community_posts").delete().eq("id", postId);
  if (error) throw error;
};

export const pinPost = async (postId: string, isPinned: boolean) => {
  return updatePost(postId, { is_pinned: isPinned });
};

//  Comments / Replies 

export const getComments = async (postId: string) => {
  const { data, error } = await supabase
    .from("community_comments")
    .select("*, likes:community_likes(count)")
    .eq("post_id", postId)
    .order("created_at", { ascending: true });
  if (error) throw error;

  const profileMap = await getProfilesByIds((data || []).map((c: any) => c.user_id));
  return (data || []).map((c: any) => ({
    ...c,
    author: profileMap.get(c.user_id) || null,
    likesCount: c.likes?.[0]?.count || 0,
  }));
};

export const createComment = async (comment: {
  post_id: string;
  user_id: string;
  content: string;
  parent_id?: string;
}) => {
  const { data, error } = await supabase
    .from("community_comments")
    .insert({ ...comment, created_at: new Date().toISOString() })
    .select("*")
    .single();
  if (error) throw error;

  const profileMap = await getProfilesByIds([data?.user_id]);

  // Award points for replying
  if (comment.user_id) {
    await awardPoints(comment.user_id, 3, "Replied to a post");
  }

  return {
    ...data,
    author: profileMap.get(data?.user_id) || null,
  };
};

export const markBestAnswer = async (commentId: string, postId: string) => {
  // Unmark any existing best answer
  await supabase
    .from("community_comments")
    .update({ is_best_answer: false })
    .eq("post_id", postId);

  // Mark new best answer
  const { data, error } = await supabase
    .from("community_comments")
    .update({ is_best_answer: true })
    .eq("id", commentId)
    .select()
    .single();
  if (error) throw error;

  // Award points to the commenter
  if (data?.user_id) {
    await awardPoints(data.user_id, 10, "Best answer selected");
  }

  return data;
};

//  Likes 

export const toggleLike = async (userId: string, targetType: "post" | "comment", targetId: string) => {
  const column = targetType === "post" ? "post_id" : "comment_id";

  // Check if already liked
  const { data: existing } = await supabase
    .from("community_likes")
    .select("id")
    .eq("user_id", userId)
    .eq(column, targetId)
    .maybeSingle();

  if (existing) {
    // Unlike
    await supabase.from("community_likes").delete().eq("id", existing.id);
    return false;
  } else {
    // Like
    await supabase.from("community_likes").insert({
      user_id: userId,
      [column]: targetId,
      created_at: new Date().toISOString(),
    });
    // Award 1 point for liking
    await awardPoints(userId, 1, `Liked a ${targetType}`);
    return true;
  }
};

export const getUserRsvpedEventIds = async (userId: string) => {
  const { data, error } = await supabase
    .from("community_event_rsvps")
    .select("event_id")
    .eq("user_id", userId);
  if (error) throw error;
  return (data || []).map((r: any) => String(r.event_id));
};

export const getUserLikes = async (userId: string) => {
  const { data, error } = await supabase
    .from("community_likes")
    .select("post_id, comment_id")
    .eq("user_id", userId);
  if (error) throw error;
  return {
    postIds: (data || []).filter((l: any) => l.post_id).map((l: any) => l.post_id),
    commentIds: (data || []).filter((l: any) => l.comment_id).map((l: any) => l.comment_id),
  };
};

//  Member Management 

export const getCommunityMembers = async (communityId: string, filters?: { search?: string }) => {
  let query = supabase
    .from("community_members")
    .select("*")
    .eq("community_id", communityId);
  
  const { data, error } = await query;
  if (error) throw error;

  const profileMap = await getProfilesByIds((data || []).map((m: any) => m.user_id));
  
  return (data || []).map((m: any) => ({
    ...m,
    user: profileMap.get(m.user_id) || null,
  }));
};

export const updateMemberRole = async (communityId: string, userId: string, role: string) => {
  const { data, error } = await supabase
    .from("community_members")
    .update({ role, updated_at: new Date().toISOString() })
    .eq("community_id", communityId)
    .eq("user_id", userId)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const banMember = async (communityId: string, userId: string, reason: string) => {
  const { data, error } = await supabase
    .from("community_members")
    .update({ is_banned: true, ban_reason: reason, updated_at: new Date().toISOString() })
    .eq("community_id", communityId)
    .eq("user_id", userId)
    .select()
    .single();
  if (error) throw error;
  return data;
};

//  Analytics 

export const getCommunityAnalytics = async (communityId: string) => {
  // Posts per day (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  // Member growth (mock logic for now, should ideally be a RPC)
  const { data: members } = await supabase
    .from('community_members')
    .select('joined_at')
    .eq('community_id', communityId)
    .gte('joined_at', thirtyDaysAgo.toISOString());

  // Engagement summaries
  const { data: topPosts } = await supabase
    .from('community_posts')
    .select('id, content, like_count, comment_count, created_at')
    .eq('community_id', communityId)
    .order('like_count', { ascending: false })
    .limit(5);

  return {
    activity: [], // Needs proper RPC or group by query
    growth: members || [],
    topPosts: topPosts || [],
  };
};

//  Reports / Moderation 

export const reportPost = async (report: {
  post_id: string;
  reported_by: string;
  reason: string;
  details?: string;
}) => {
  const { data, error } = await supabase
    .from("community_reports")
    .insert({ ...report, status: "pending", created_at: new Date().toISOString() })
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const getReports = async (status?: string) => {
  let query = supabase
    .from("community_reports")
    .select("*, post:community_posts(id, content, author:users(full_name)), reporter:users!reported_by(full_name)")
    .order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  const { data, error } = await query;
  if (error) throw error;
  return data || [];
};

export const resolveReport = async (reportId: string, resolution: "approved" | "rejected" | "hidden") => {
  const { data, error } = await supabase
    .from("community_reports")
    .update({ status: resolution, resolved_at: new Date().toISOString() })
    .eq("id", reportId)
    .select()
    .single();
  if (error) throw error;

  // If hidden, hide the post
  if (resolution === "hidden" && data?.post_id) {
    await supabase.from("community_posts").update({ is_hidden: true }).eq("id", data.post_id);
  }

  return data;
};

//  Events 

export const getEvents = async () => {
  const nowIso = new Date().toISOString();
  const { data, error } = await supabase
    .from("community_events")
    .select("*, rsvps:community_event_rsvps(count)")
    .gte("date", nowIso)
    .order("date", { ascending: true });
  if (error) throw error;
  return (data || []).map((e: any) => ({
    ...e,
    attendees: e.rsvps?.[0]?.count || 0,
  }));
};

export const createEvent = async (event: {
  title: string;
  description?: string;
  date: string;
  time: string;
  location: string;
  created_by: string;
}) => {
  const { data, error } = await supabase
    .from("community_events")
    .insert(event)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const toggleRsvp = async (eventId: string, userId: string) => {
  const { data: existing } = await supabase
    .from("community_event_rsvps")
    .select("id")
    .eq("event_id", eventId)
    .eq("user_id", userId)
    .maybeSingle();

  if (existing) {
    await supabase.from("community_event_rsvps").delete().eq("id", existing.id);
    return false;
  } else {
    await supabase.from("community_event_rsvps").insert({
      event_id: eventId,
      user_id: userId,
      rsvped_at: new Date().toISOString(),
    });
    // Award 5 points for RSVPing
    await awardPoints(userId, 5, "RSVPed to an event", eventId);
    return true;
  }
};

//  Gamification 

export const awardPoints = async (userId: string, points: number, reason: string, sourceId?: string) => {
  const { data, error } = await supabase
    .from("point_history")
    .insert({
      user_id: userId,
      points,
      reason,
      source_id: sourceId,
      created_at: new Date().toISOString(),
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const getLeaderboard = async (limit: number = 10) => {
  const { data, error } = await supabase
    .from("user_points")
    .select("*, user:users(full_name, avatar_url)")
    .order("total_points", { ascending: false })
    .limit(limit);
  if (error) throw error;

  return data || [];
};

export const getUserBadges = async (userId: string) => {
  const { data, error } = await supabase
    .from("user_badges")
    .select("*, badge:badges(*)")
    .eq("user_id", userId)
    .order("earned_at", { ascending: false });
  if (error) throw error;
  return data || [];
};

export const checkAndAwardBadges = async (userId: string) => {
  const { data: stats } = await supabase
    .from("user_points")
    .select("total_points")
    .eq("user_id", userId)
    .maybeSingle();

  const totalPoints = stats?.total_points || 0;

  // Get all available badges
  const { data: allBadges } = await supabase.from("badges").select("*");
  if (!allBadges) return;

  // Get user's current badges
  const { data: existing } = await supabase
    .from("user_badges")
    .select("badge_id")
    .eq("user_id", userId);
  
  const existingIds = new Set((existing || []).map(b => b.badge_id));

  for (const badge of allBadges) {
    if (badge.criteria_type === 'points' && totalPoints >= badge.criteria_value && !existingIds.has(badge.id)) {
      await supabase.from("user_badges").insert({
        user_id: userId,
        badge_id: badge.id,
        earned_at: new Date().toISOString(),
      });
    }
  }
};

// ─── Real-time Subscriptions ─────────────────────────────────────────────────

export type RealtimeCallback<T> = (payload: { new: T; old?: T; eventType: 'INSERT' | 'UPDATE' | 'DELETE' }) => void;

/**
 * Subscribe to real-time posts in a space
 */
export const subscribeToSpacePosts = (
  spaceId: string,
  callback: RealtimeCallback<any>
) => {
  const channel = supabase
    .channel(`space-posts-${spaceId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'community_posts',
        filter: `space_id=eq.${spaceId}`,
      },
      (payload) => {
        callback({
          new: payload.new as any,
          old: payload.old as any,
          eventType: payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
        });
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
};

/**
 * Subscribe to real-time comments on a post
 */
export const subscribeToPostComments = (
  postId: string,
  callback: RealtimeCallback<any>
) => {
  const channel = supabase
    .channel(`post-comments-${postId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'community_comments',
        filter: `post_id=eq.${postId}`,
      },
      (payload) => {
        callback({
          new: payload.new as any,
          old: payload.old as any,
          eventType: payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
        });
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
};

/**
 * Subscribe to all community posts (global feed)
 */
export const subscribeToAllPosts = (callback: RealtimeCallback<any>) => {
  const channel = supabase
    .channel('all-community-posts')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'community_posts',
      },
      (payload) => {
        callback({
          new: payload.new as any,
          old: payload.old as any,
          eventType: payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
        });
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
};

/**
 * Subscribe to likes on a specific post
 */
export const subscribeToPostLikes = (
  postId: string,
  callback: RealtimeCallback<any>
) => {
  const channel = supabase
    .channel(`post-likes-${postId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'community_likes',
        filter: `post_id=eq.${postId}`,
      },
      (payload) => {
        callback({
          new: payload.new as any,
          old: payload.old as any,
          eventType: payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
        });
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
};

/**
 * Subscribe to community events
 */
export const subscribeToEvents = (callback: RealtimeCallback<any>) => {
  const channel = supabase
    .channel('community-events')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'community_events',
      },
      (payload) => {
        callback({
          new: payload.new as any,
          old: payload.old as any,
          eventType: payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
        });
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
};
