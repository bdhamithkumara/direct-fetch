"use server";

import { createClient } from "@/lib/supabase/server";

export interface Post {
  post: string;
}

export const getPost = async (keyword: string): Promise<Post[]> => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("post")
    .select("post")
    .eq("keyword", keyword);

  if (error) {
    console.error("Error fetching posts:", error.message);
    return [];
  }

  return data || [];
};
