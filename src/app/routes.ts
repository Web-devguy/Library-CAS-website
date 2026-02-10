import { createBrowserRouter } from 'react-router';
import { HomePage } from './pages/HomePage';
import { SavedPage } from './pages/SavedPage';
import { ProfilePage } from './pages/ProfilePage';
import { NotFoundPage } from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: HomePage,
  },
  {
    path: '/saved',
    Component: SavedPage,
  },
  {
    path: '/profile',
    Component: ProfilePage,
  },
  {
    path: '*',
    Component: NotFoundPage,
  },
]);
