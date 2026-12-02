import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Cliente de Supabase - se inicializa solo si las credenciales están configuradas
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface RSVPData {
  name: string;
  email: string;
  phone: string;
  companions: number;
  created_at?: string;
}

export async function saveRSVP(data: RSVPData) {
  if (!supabase) {
    console.warn('Supabase no está configurado. Configurar NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en .env.local');
    throw new Error('Supabase no está configurado');
  }

  const { data: result, error } = await supabase
    .from('rsvps')
    .insert([
      {
        ...data,
        created_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) {
    console.error('Error saving RSVP:', error);
    throw error;
  }

  return result;
}
