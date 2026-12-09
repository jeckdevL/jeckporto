import { supabase } from "../../lib/supabase"

export async function saveProfileFields(profileRow, fields) {
  if (profileRow?.id !== undefined && profileRow?.id !== null) {
    return supabase
      .from("profile")
      .update(fields)
      .eq("id", profileRow.id)
      .select()
      .maybeSingle()
  }
  return supabase.from("profile").insert(fields).select().maybeSingle()
}
