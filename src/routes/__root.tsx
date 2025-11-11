import * as React from 'react';
import { Outlet, createRootRoute } from '@tanstack/react-router';

import Main from '../components/Main';
import Header from '../components/Header';
import Footer from '../components/Footer';
import NotFound from '../components/NotFound';

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: () => <NotFound />,
})

function RootComponent() {
  return (
    <React.Fragment>
      <Header />
        <Main>
          <Outlet />
        </Main>
      <Footer />
    </React.Fragment>
  )
}
