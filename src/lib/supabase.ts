import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://mock-url.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'mock-key';

// This is the actual client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Fallback Mock DB Wrapper for users who haven't set up Supabase yet
export const getDB = () => {
  const hasSupabaseKeys = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;
  
  if (hasSupabaseKeys) {
    return supabase;
  }
  
  console.warn('Supabase keys not found. Using local mock layer for data operations.');
  // Return a mock implementation of the necessary DB calls
  return {
    from: (table: string) => ({
      select: () => Promise.resolve({ data: [], error: null }),
      insert: (data: any) => Promise.resolve({ data, error: null }),
      update: (data: any) => Promise.resolve({ data, error: null }),
      delete: () => Promise.resolve({ data: null, error: null })
    })
  };
};
