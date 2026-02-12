import { createFileRoute } from '@tanstack/react-router';
import WorkLifePage from '../../pages/WorkLife';

export const Route = createFileRoute('/work-life/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
        <WorkLifePage />
    </div>
  )
}
