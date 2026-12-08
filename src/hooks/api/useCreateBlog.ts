import { axiosInstance } from "@/lib/axios";
import type { CreateBlogSchema } from "@/schemas/blog";

import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

interface ResponsiveFileService {
  fileURL: string;
  filePath: string;
}

function useCreateBlog() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (values: CreateBlogSchema) => {
      // setp 1: uploud thumbnail ke backendles file service
      const formData = new FormData();
      formData.append("file", values.thumbnail);
      const folderName: string = "images";
      const fileName = Date.now() + Math.floor(Math.random() * 1000);
      const response = await axiosInstance.post<ResponsiveFileService>(
        `/files/${folderName}/${fileName}`,
        formData
      );
      // step 2: submit data yg berupa tulisan ke backendles database
      await axiosInstance.post("/data/Blogs", {
        tittle: values.title,
        description: values.description,
        author: values.author,
        category: values.category,
        content: values.content,
        thumbnail: response.data.fileURL,
      });
    },
    onSuccess: () => {
      toast.success("Create Blog succes!");
      navigate("/");
    },
    onError: () => {
      toast.error("Create Blog failed");
    },
  });
}
export default useCreateBlog;
