import { createFileRoute } from '@tanstack/react-router';
import BlogsPage from '../../pages/Blogs/BlogsListing';

export const Route = createFileRoute('/blogs/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
        <BlogsPage />
    </div>
  )
}
