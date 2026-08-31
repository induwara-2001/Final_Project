import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://azxldpxwggeqzdbcepye.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF6eGxkcHh3Z2dlcXpkYmNlcHllIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjMyODcsImV4cCI6MjEwMzMzOTI4N30.wh5QOgFndeO_1HEkr1GEbvPaeZkmkSjPom9q2inwDF0";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
