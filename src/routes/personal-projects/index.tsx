import { createFileRoute } from '@tanstack/react-router';
import PersonalProjects from '../../pages/PersonalProjects';

export const Route = createFileRoute('/personal-projects/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
        <PersonalProjects />
    </div>
  )
}
