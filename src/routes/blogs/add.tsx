import { createFileRoute } from '@tanstack/react-router'
import AddBlogForm from '../../pages/AddBlog';

export const Route = createFileRoute('/blogs/add')({
  component: RouteComponent,
})

function RouteComponent() {

    return (
      <div>
        <AddBlogForm />
      </div>
    )
}