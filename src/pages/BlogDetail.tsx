import { Badge } from "@/components/ui/badge";
import Loading from "@/components/ui/Loading";
import NotFound from "@/components/ui/NotFound";
import useGetBlog from "@/hooks/api/useGetBlog";
import { useParams } from "react-router";

function BlogDetail() {
  const params = useParams();

  const { data: blog, isLoading } = useGetBlog(params.objectId);

  if (isLoading) {
    return <Loading />
  }

  if (!blog) {
    return <NotFound message="Blog not found" showBtnHome/>
  }
  return (
    <>
     
      <div>
        <Badge>{blog.category}</Badge>
        <h1 className="text-4xl font-bold">{blog.title}</h1>

        <img
          className="h-100 w-full object-cover"
          src={blog.thumbnail}
          alt="thubnail blog"
        />

        <p>{blog.content}</p>
      </div>
    </>
  );
}
export default BlogDetail;
