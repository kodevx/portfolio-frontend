import * as React from 'react';
import { Outlet, createRootRoute } from '@tanstack/react-router';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

import Main from '../components/layouts/MainLayout';
import Header from '../components/layouts/HeaderLayout';
import Footer from '../components/layouts/FooterLayout';
import NotFound from '../components/common/NotFound';

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: () => <NotFound />,
})

const queryClient = new QueryClient()

function RootComponent() {
  return (
    <React.Fragment>
      <QueryClientProvider client={queryClient}>
        <Header />
          <Main>
            <Outlet />
          </Main>
        <Footer />
      </QueryClientProvider>
    </React.Fragment>
  )
}
