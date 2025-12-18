import { createFileRoute } from '@tanstack/react-router';
import ContactPage from '../../pages/Contact';

export const Route = createFileRoute('/contact/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
        <ContactPage />
    </div>
  )
}
