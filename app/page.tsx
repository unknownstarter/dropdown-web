import Home from "@/components/Home";
import LatestPosts from "@/components/sections/LatestPosts";

export default function HomePage() {
  return <Home latestPosts={<LatestPosts />} />;
}
