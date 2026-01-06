
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zgminyjztnfxahhrlked.supabase.co';
const supabaseKey = 'sb_publishable_N3R_rcWhVouPaXVRbm15Lg_iDKdBsmv';

export const supabase = createClient(supabaseUrl, supabaseKey);
