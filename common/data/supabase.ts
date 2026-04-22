import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const EXPO_PUBLIC_SUPABASE_URL =
  process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://sgjfxbjwdirzfafrxnhy.supabase.co'
const EXPO_PUBLIC_SUPABASE_KEY =
  process.env.EXPO_PUBLIC_SUPABASE_KEY ??
  'sb_publishable_mDT2A0sj2pyV56bxxl3zQw_edFinC5b'

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Enums: {
      location_type: 'supermarket' | 'retail_park' | 'other'
      parking_status: 'good' | 'mixed' | 'bad' | 'unknown'
      rating_value: 'fine' | 'some_abuse' | 'chaos'
      verification_status: 'pending' | 'live'
    }
    Tables: {
      parking_locations: {
        Row: {
          best_time: string | null
          created_at: string
          id: string
          is_user_added: boolean
          latitude: number
          longitude: number
          name: string
          parent_score: number | null
          recent_ratings: number
          status: Database['public']['Enums']['parking_status']
          subtitle: string
          trend: string | null
          type: Database['public']['Enums']['location_type']
          updated_at: string
          verification_status: Database['public']['Enums']['verification_status']
          worst_time: string | null
        }
        Insert: {
          best_time?: string | null
          created_at?: string
          id?: string
          is_user_added?: boolean
          latitude: number
          longitude: number
          name: string
          parent_score?: number | null
          recent_ratings?: number
          status?: Database['public']['Enums']['parking_status']
          subtitle: string
          trend?: string | null
          type?: Database['public']['Enums']['location_type']
          updated_at?: string
          verification_status?: Database['public']['Enums']['verification_status']
          worst_time?: string | null
        }
        Update: {
          best_time?: string | null
          created_at?: string
          id?: string
          is_user_added?: boolean
          latitude?: number
          longitude?: number
          name?: string
          parent_score?: number | null
          recent_ratings?: number
          status?: Database['public']['Enums']['parking_status']
          subtitle?: string
          trend?: string | null
          type?: Database['public']['Enums']['location_type']
          updated_at?: string
          verification_status?: Database['public']['Enums']['verification_status']
          worst_time?: string | null
        }
        Relationships: []
      }
      parking_ratings: {
        Row: {
          created_at: string
          id: string
          location_id: string
          rating_value: Database['public']['Enums']['rating_value']
        }
        Insert: {
          created_at?: string
          id?: string
          location_id: string
          rating_value: Database['public']['Enums']['rating_value']
        }
        Update: {
          created_at?: string
          id?: string
          location_id?: string
          rating_value?: Database['public']['Enums']['rating_value']
        }
        Relationships: [
          {
            columns: ['location_id']
            foreignKeyName: 'parking_ratings_location_id_fkey'
            isOneToOne: false
            referencedColumns: ['id']
            referencedRelation: 'parking_locations'
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
  }
}

export const supabase = createClient<Database>(
  EXPO_PUBLIC_SUPABASE_URL,
  EXPO_PUBLIC_SUPABASE_KEY,
  {
    auth: {
      autoRefreshToken: true,
      detectSessionInUrl: false,
      persistSession: true,
      storage: AsyncStorage,
    },
  }
)
