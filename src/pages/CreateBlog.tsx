import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import useCreateBlog from "@/hooks/api/useCreateBlog";
import { createBlogSchema, type CreateBlogSchema } from "@/schemas/blog";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

function CreateBlog() {

    const { mutate, isPending } = useCreateBlog();
  const form = useForm<CreateBlogSchema>({
    resolver: zodResolver(createBlogSchema),
    defaultValues: {
      title: "",
      description: "",
      author: "",
      category: "",
      content: "",
      thumbnail: undefined,
    },
  });

  const handleCreate = (values: CreateBlogSchema) => {
    mutate(values);

  };

  return (
    <div className="container mx-auto">
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Create Blog Page</CardTitle>
          <CardDescription>
            Help us improve by reporting bugs you encounter.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="create-blog" onSubmit={form.handleSubmit(handleCreate)}>
            <FieldGroup>
              <Controller
                name="title"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-create-title">title</FieldLabel>
                    <Input
                      {...field}
                      id="form-create-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="Your Blog title"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="description"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-create-description">description</FieldLabel>
                    <Textarea
                      {...field}
                      id="form-create-description"
                      aria-invalid={fieldState.invalid}
                      placeholder="Your Blog description"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="author"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-create-author">Author</FieldLabel>
                    <Input
                      {...field}
                      id="form-create-author"
                      aria-invalid={fieldState.invalid}
                      placeholder="Your Blog author"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="category"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-create-category">category</FieldLabel>
                    <Input
                      {...field}
                      id="form-create-category"
                      aria-invalid={fieldState.invalid}
                      placeholder="Your Blog category"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="content"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-create-content">content</FieldLabel>
                    <Input
                      {...field}
                      id="form-create-content"
                      aria-invalid={fieldState.invalid}
                      placeholder="Your Blog content"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="thumbnail"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-create-thumbnail">thumbnail</FieldLabel>
                    <Input
                      id="form-create-thumbnail"
                      aria-invalid={fieldState.invalid}
                      placeholder="Your Blog thumbnail"
                      type="file"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) field.onChange(file);
                      }}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => {}}>
              Reset
            </Button>
            <Button type="submit" form="create-blog" disabled={isPending}>
              {isPending ? "Loading" : "Submit"}
            </Button>
          </Field>
        </CardFooter>
      </Card>
    </div>
  );
}
export default CreateBlog;
