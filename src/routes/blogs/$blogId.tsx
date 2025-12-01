import { createFileRoute } from '@tanstack/react-router'
import BlogDetails from '../../pages/BlogDetails';

export const Route = createFileRoute('/blogs/$blogId')({
  component: RouteComponent,
})

function RouteComponent() {
    const { blogId } = Route.useParams();

    return (
      <div>
        <BlogDetails id={Number(blogId)} />
      </div>
    )
}
