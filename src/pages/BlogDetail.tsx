import useGetBlog from "@/hooks/api/useGetBlog";
import { useParams } from "react-router";
import { Badge } from "@/components/ui/badge";

function BlogDetail() {
  const params = useParams();

  const { data: blog, isLoading } = useGetBlog(params.objectId);

  if (isLoading) {
    return (
      <div className="h-40 items-center justify-center text-center">
        <p>Loading..</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="h-40 text-center">
        <p>Blog Not Found</p>
      </div>
    );
  }
  return (
    <div>
      <Badge>{blog.category}</Badge>
      <h1 className="text-4xl font-bold">{blog.tittle}</h1>

      <img
        className="h-100 w-full object-cover"
        src={blog.thumbnail}
        alt="thubnail blog"
      />

      <p>{blog.content}</p>
    </div>
  );
}
export default BlogDetail;
