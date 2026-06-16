"use server";

import { createClient } from "@/utils/supabase/server";

export async function createProject(name: string, _description?: string, _taskDefinition?: string) {
  const supabase = await createClient();

  const { data, error } = await supabase.from('projects').insert({
    name,
    status: 'Active',
    agents_assigned: [],
    efficiency: null,
  }).select().single();

  if (error) {
    console.error("Error creating project:", error);
    throw new Error(error.message);
  }

  return data;
}
