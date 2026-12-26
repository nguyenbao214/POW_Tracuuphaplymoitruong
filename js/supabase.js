import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.8/+esm';

export const SUPABASE_URL = 'https://ehakojtrxmhmbozcusup.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_0QdldWzaeeCOYMaYovVy7g_L_SQ_g-K';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export async function layPhienHienTai() {
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    throw error;
  }
  return data.session || null;
}

export async function baoDamPhienDangNhap() {
  const session = await layPhienHienTai();
  if (session) {
    return session;
  }
  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) {
    throw error;
  }
  if (!data?.session) {
    throw new Error('Không tạo được phiên đăng nhập ẩn danh.');
  }
  return data.session;
}
