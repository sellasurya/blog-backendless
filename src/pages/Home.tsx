import Loading from "@/components/ui/Loading";
import useGetBlogs from "../hooks/api/useGetBlogs";
import BlogCard from "./BlogCard";

function Home() {
  const { data: blogs, isLoading } = useGetBlogs();

  return (
    <div>
      {isLoading ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-3">
          {blogs?.map((blog) => {
            return <BlogCard blog={blog} />;
          })}
        </div>
      )}
    </div>
  );
}

export default Home;
