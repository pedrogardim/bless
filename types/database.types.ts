export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string | null;
          first_name: string | null;
          last_name: string | null;
          bio: string | null;
          faith_description: string | null;
          images: Json | null;
          gender: string | null;
          birthday: string | null;
          children: boolean | null;
          interests: Json | null;
          church: string | null;
          marital_status: string | null;
          drinking_habits: string | null;
          invisible_mode: boolean | null;
          block_suggestion: boolean | null;
          block_instant: boolean | null;
          push_on_message: boolean | null;
          push_on_like: boolean | null;
          push_on_connect: boolean | null;
          filter_distance: number | null;
          filter_age_range: Json | null;
          filter_relationship: string | null;
          filter_show_gender: string | null;
          filter_children: string | null;
          filter_sort_mode: string | null;
          rewards: Json | null;
          gold_until: string | null;
          plan: string | null;
          plan_expiration_date: string | null;
          expo_push_tokens: Json | null;
          fb_id: string | null;
          social_auth_type: string | null;
          referrer_id: string | null;
          affiliate_url: string | null;
          platform: string | null;
          created_at: string | null;
          last_login_at: string | null;
          last_activity_at: string | null;
          energy_level: number | null;
          affinity: number | null;
          distance: number | null;
          posts_count: number | null;
          matches_count: number | null;
          location: unknown | null;
          recommendations: Json | null;
        };
        Insert: {
          id?: string;
          email?: string | null;
          first_name?: string | null;
          last_name?: string | null;
          bio?: string | null;
          faith_description?: string | null;
          images?: Json | null;
          gender?: string | null;
          birthday?: string | null;
          children?: boolean | null;
          interests?: Json | null;
          church?: string | null;
          marital_status?: string | null;
          drinking_habits?: string | null;
          invisible_mode?: boolean | null;
          block_suggestion?: boolean | null;
          block_instant?: boolean | null;
          push_on_message?: boolean | null;
          push_on_like?: boolean | null;
          push_on_connect?: boolean | null;
          filter_distance?: number | null;
          filter_age_range?: Json | null;
          filter_relationship?: string | null;
          filter_show_gender?: string | null;
          filter_children?: string | null;
          filter_sort_mode?: string | null;
          rewards?: Json | null;
          gold_until?: string | null;
          plan?: string | null;
          plan_expiration_date?: string | null;
          expo_push_tokens?: Json | null;
          fb_id?: string | null;
          social_auth_type?: string | null;
          referrer_id?: string | null;
          affiliate_url?: string | null;
          platform?: string | null;
          created_at?: string | null;
          last_login_at?: string | null;
          last_activity_at?: string | null;
          energy_level?: number | null;
          affinity?: number | null;
          distance?: number | null;
          posts_count?: number | null;
          matches_count?: number | null;
          location?: unknown | null;
          recommendations?: Json | null;
        };
        Update: {
          id?: string;
          email?: string | null;
          first_name?: string | null;
          last_name?: string | null;
          bio?: string | null;
          faith_description?: string | null;
          images?: Json | null;
          gender?: string | null;
          birthday?: string | null;
          children?: boolean | null;
          interests?: Json | null;
          church?: string | null;
          marital_status?: string | null;
          drinking_habits?: string | null;
          invisible_mode?: boolean | null;
          block_suggestion?: boolean | null;
          block_instant?: boolean | null;
          push_on_message?: boolean | null;
          push_on_like?: boolean | null;
          push_on_connect?: boolean | null;
          filter_distance?: number | null;
          filter_age_range?: Json | null;
          filter_relationship?: string | null;
          filter_show_gender?: string | null;
          filter_children?: string | null;
          filter_sort_mode?: string | null;
          rewards?: Json | null;
          gold_until?: string | null;
          plan?: string | null;
          plan_expiration_date?: string | null;
          expo_push_tokens?: Json | null;
          fb_id?: string | null;
          social_auth_type?: string | null;
          referrer_id?: string | null;
          affiliate_url?: string | null;
          platform?: string | null;
          created_at?: string | null;
          last_login_at?: string | null;
          last_activity_at?: string | null;
          energy_level?: number | null;
          affinity?: number | null;
          distance?: number | null;
          posts_count?: number | null;
          matches_count?: number | null;
          location?: unknown | null;
          recommendations?: Json | null;
        };
      };
      posts: {
        Row: {
          id: string;
          user_id: string;
          image_url: string | null;
          caption: string | null;
          category: string | null;
          location: unknown | null;
          created_at: string | null;
          reactions: Json | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          image_url?: string | null;
          caption?: string | null;
          category?: string | null;
          location?: unknown | null;
          created_at?: string | null;
          reactions?: Json | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          image_url?: string | null;
          caption?: string | null;
          category?: string | null;
          location?: unknown | null;
          created_at?: string | null;
          reactions?: Json | null;
        };
      };
      relations: {
        Row: {
          id: string;
          user_id: string;
          target_user_id: string;
          swipe_type: string;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          target_user_id: string;
          swipe_type: string;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          target_user_id?: string;
          swipe_type?: string;
          created_at?: string | null;
        };
      };
      matches: {
        Row: {
          id: string;
          user1_id: string;
          user2_id: string;
          created_at: string | null;
          deleted: boolean | null;
          is_instant: boolean | null;
        };
        Insert: {
          id?: string;
          user1_id: string;
          user2_id: string;
          created_at?: string | null;
          deleted?: boolean | null;
          is_instant?: boolean | null;
        };
        Update: {
          id?: string;
          user1_id?: string;
          user2_id?: string;
          created_at?: string | null;
          deleted?: boolean | null;
          is_instant?: boolean | null;
        };
      };
      messages: {
        Row: {
          id: string;
          conversation_id: string;
          sender_id: string;
          text: string | null;
          image_url: string | null;
          audio_url: string | null;
          location: unknown | null;
          sent: boolean | null;
          received: boolean | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          sender_id: string;
          text?: string | null;
          image_url?: string | null;
          audio_url?: string | null;
          location?: unknown | null;
          sent?: boolean | null;
          received?: boolean | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          sender_id?: string;
          text?: string | null;
          image_url?: string | null;
          audio_url?: string | null;
          location?: unknown | null;
          sent?: boolean | null;
          received?: boolean | null;
          created_at?: string | null;
        };
      };
      reports: {
        Row: {
          id: string;
          reporter_id: string;
          reported_user_id: string;
          reason: string;
          description: string | null;
          status: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          reporter_id: string;
          reported_user_id: string;
          reason: string;
          description?: string | null;
          status?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          reporter_id?: string;
          reported_user_id?: string;
          reason?: string;
          description?: string | null;
          status?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      ads: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          image_url: string | null;
          target_audience: Json | null;
          start_date: string | null;
          end_date: string | null;
          is_active: boolean | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          image_url?: string | null;
          target_audience?: Json | null;
          start_date?: string | null;
          end_date?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          image_url?: string | null;
          target_audience?: Json | null;
          start_date?: string | null;
          end_date?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
        };
      };
      settings: {
        Row: {
          id: string;
          key: string;
          value: Json;
          description: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          key: string;
          value: Json;
          description?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          key?: string;
          value?: Json;
          description?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      stats: {
        Row: {
          id: string;
          metric: string;
          value: Json;
          date: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          metric: string;
          value: Json;
          date?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          metric?: string;
          value?: Json;
          date?: string | null;
          created_at?: string | null;
        };
      };
      rewards: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          amount: number;
          description: string | null;
          expires_at: string | null;
          used: boolean | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: string;
          amount: number;
          description?: string | null;
          expires_at?: string | null;
          used?: boolean | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          type?: string;
          amount?: number;
          description?: string | null;
          expires_at?: string | null;
          used?: boolean | null;
          created_at?: string | null;
        };
      };
      deleted_users: {
        Row: {
          id: string;
          user_data: Json;
          matches_data: Json | null;
          relations_data: Json | null;
          deleted_by: string | null;
          deleted_at: string | null;
        };
        Insert: {
          id?: string;
          user_data: Json;
          matches_data?: Json | null;
          relations_data?: Json | null;
          deleted_by?: string | null;
          deleted_at?: string | null;
        };
        Update: {
          id?: string;
          user_data?: Json;
          matches_data?: Json | null;
          relations_data?: Json | null;
          deleted_by?: string | null;
          deleted_at?: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
