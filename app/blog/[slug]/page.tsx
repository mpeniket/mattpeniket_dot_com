import { Metadata } from "next";
import { notFound } from "next/navigation";
import PostView from "@/components/blog/post-view";
import { getPost, getPostSlugs } from "@/lib/posts";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  getPostSlugs().map((slug) => ({ slug }));

export const generateMetadata = async ({ params }: Params): Promise<Metadata> => {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} – Matt Peniket`,
    description: post.dek,
    openGraph: {
      title: post.title,
      description: post.dek,
      type: "article",
      images: post.cover ? [post.cover] : undefined,
    },
  };
};

export default async function PostPage({ params }: Params) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return <PostView post={post} />;
}
