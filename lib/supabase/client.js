import { createBrowserClient } from "@supabase/ssr"

let client = null

export function createClient() {
  if (client) {
    return client
  }

  const supabaseUrl = "https://sxmremaokfnbsfcpbjzo.supabase.co"
  const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN4bXJlbWFva2ZuYnNmY3BianpvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwODQwMTAsImV4cCI6MjA3OTY2MDAxMH0.iXuBsLi2PcKLL1oT1fxHVGvqL0_g3AEg3Ozyd8nfFJ4"

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error("[v0] Supabase environment variables are missing")
    throw new Error("Supabase environment variables are not configured")
  }

  client = createBrowserClient(supabaseUrl, supabaseAnonKey)
  return client
}
