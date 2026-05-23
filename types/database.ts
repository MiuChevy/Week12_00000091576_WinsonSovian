export type Message = Database['public']['Tables']['messages']['Row']
export type User = Database['public']['Tables']['users']['Row']
export type Image = Database['public']['Tables']['images']['Row']

export type Database = {
  public: {
    Tables: {
      messages: {
        Row: {
          id: number
          created_at: string
          content: string
          sender: string
        }
        Insert: {
          id?: number
          created_at?: string
          content: string
          sender: string
        }
        Update: {
          id?: number
          created_at?: string
          content?: string
          sender?: string
        }
      }
      users: {
        Row: {
          id: string
          first: string
          last: string
          birth: number
          created_at: string
        }
        Insert: {
          id?: string
          first: string
          last: string
          birth: number
          created_at?: string
        }
        Update: {
          id?: string
          first?: string
          last?: string
          birth?: number
          created_at?: string
        }
      }
      images: {
        Row: {
          id: string
          uri: string
          filename: string | null
          created_at: string
        }
        Insert: {
          id?: string
          uri: string
          filename?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          uri?: string
          filename?: string | null
          created_at?: string
        }
      }
    }
  }
}