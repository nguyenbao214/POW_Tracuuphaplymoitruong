import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.8/+esm';

export const SUPABASE_URL = 'https://ehakojtrxmhmbozcusup.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_0QdldWzaeeCOYMaYovVy7g_L_SQ_g-K';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
