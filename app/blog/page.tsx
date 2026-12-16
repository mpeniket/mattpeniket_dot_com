import { Metadata } from "next";
import BlogIndex from "@/components/blog/blog-index";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog – Matt Peniket",
  description: "Notes on software, AI and cloud",
};

export default function BlogPage() {
  return <BlogIndex posts={getAllPosts()} />;
}
