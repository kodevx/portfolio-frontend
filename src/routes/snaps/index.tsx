import { createFileRoute } from '@tanstack/react-router'
import Snaps from '../../pages/Snaps';

export const Route = createFileRoute('/snaps/')({
  component: RouteComponent,
})

function RouteComponent() {
    return (
        <div>
            <Snaps />
        </div>
    )
}
