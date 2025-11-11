import * as React from 'react';
import { Outlet, createRootRoute } from '@tanstack/react-router';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

import Main from '../components/Main';
import Header from '../components/Header';
import Footer from '../components/Footer';
import NotFound from '../components/NotFound';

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
