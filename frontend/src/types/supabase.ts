export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          name: string
          status: 'Active' | 'Blocked' | 'Paused'
          agents_assigned: string[] | null
          efficiency: number | null
          last_modified: string
          description: string | null
          task_definition: string | null
        }
        Insert: {
          id?: string
          name: string
          status?: 'Active' | 'Blocked' | 'Paused'
          agents_assigned?: string[] | null
          efficiency?: number | null
          last_modified?: string
          description?: string | null
          task_definition?: string | null
        }
        Update: {
          id?: string
          name?: string
          status?: 'Active' | 'Blocked' | 'Paused'
          agents_assigned?: string[] | null
          efficiency?: number | null
          last_modified?: string
          description?: string | null
          task_definition?: string | null
        }
        Relationships: []
      }
      workflow_events: {
        Row: {
          id: string
          agent_name: string
          action: string
          icon: string
          icon_color: string
          created_at: string
        }
        Insert: {
          id?: string
          agent_name: string
          action: string
          icon: string
          icon_color: string
          created_at?: string
        }
        Update: {
          id?: string
          agent_name?: string
          action?: string
          icon?: string
          icon_color?: string
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      project_status: 'Active' | 'Blocked' | 'Paused'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
