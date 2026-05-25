import { Navigate, createBrowserRouter } from 'react-router-dom'
import { AppShell } from 'shared/ui/app-shell/app-shell'
import { NotFoundPage } from 'pages/not-found/ui/not-found-page'
import { WorkLogCreatePage } from 'pages/work-log-form/ui/work-log-create-page'
import { WorkLogEditPage } from 'pages/work-log-form/ui/work-log-edit-page'
import { WorkLogListPage } from 'pages/work-log-list/ui/work-log-list-page'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <Navigate to="/work-log" replace />,
      },
      {
        path: 'work-log',
        element: <WorkLogListPage />,
      },
      {
        path: 'work-log/new',
        element: <WorkLogCreatePage />,
      },
      {
        path: 'work-log/:id/edit',
        element: <WorkLogEditPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])
