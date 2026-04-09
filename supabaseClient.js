import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

export const supabase = createClient(
  "https://txjwocmqsuenqpkrkize.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR4andvY21xc3VlbnFwa3JraXplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU3NTg1ODUsImV4cCI6MjA5MTMzNDU4NX0.jxvGLkUpxr-TbUeAhlPQoGroM4FSYbICy8e3uPtO0GY"
);