import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://wyjvpqsonnkwotkhibof.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind5anZwcXNvbm5rd290a2hpYm9mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA1MjY5ODEsImV4cCI6MjA5NjEwMjk4MX0.Xh8XF0pAq7TCRJrh4kh4DrSbi8d-QbaEytDjyp_OWCk";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
