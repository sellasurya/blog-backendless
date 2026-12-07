import { UseAuth } from "@/stores/useAuth";
import useGetBlogs from "../hooks/api/useGetBlogs";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

function Home() {
  const { data: blogs, isLoading } = useGetBlogs();

  const { user, logout } = UseAuth();

  return (
    <div>
      <div className="flex items-center justify-between p-8">
        <h1 className="text-[30px] text-[#0EBC5f]">Homepage</h1>

        {user ? (
          <div>
            <p>{user?.name}</p>
            <Button variant="destructive" onClick={logout}>
              logout
            </Button>
          </div>
        ) : (
          <Link to="/login">
            <Button variant="outline">login</Button>
          </Link>
        )}
      </div>
      {isLoading ? (
        <div className="flex justify-center">
          <p>Loading...</p>
        </div>
      ) : (
        <div className="grid grid-cols-3">
          {blogs?.map((blog) => {
            return (
              <Link to={`/blogs/${blog.objectId}`} key={blog.objectId}>
                <div key={blog.objectId} className="border border-black p-16">
                  <img src={blog.thumbnail} alt="Gambar thumbnail" />
                  <p className="font- mt-4 font-mono text-sm">
                    {blog.category} - {blog.author}
                  </p>
                  <p className="text-xl font-bold">{blog.title}</p>
                  <p>{blog.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Home;
