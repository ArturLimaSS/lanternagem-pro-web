// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router';
import Loadable from '../layouts/full/shared/loadable/Loadable';

/* ***Layouts**** */
const FullLayout = Loadable(lazy(() => import('../layouts/full/FullLayout')));
const BlankLayout = Loadable(lazy(() => import('../layouts/blank/BlankLayout')));

/* ****Pages***** */
const Dashboard = Loadable(lazy(() => import('../views/dashboard/Dashboard')));
const VeiculoList = Loadable(lazy(() => import('../views/veiculo/VeiculoList')));
const VeiculoRegister = Loadable(lazy(() => import('../views/veiculo/VeiculoRegister')));
const ClientePage = Loadable(lazy(() => import('../views/app/cliente.page')));
const KanbanPage = Loadable(lazy(() => import('../views/kanban/KanbanPage')));
const OrcamentoRegister = Loadable(lazy(() => import('../views/orcamento/OrcamentoRegister')));
const Error = Loadable(lazy(() => import('../views/authentication/Error')));

const Router = [
  {
    path: '/',
    element: <FullLayout />,
    children: [
      { path: '/', element: <Navigate to="/dashboard" /> },
      { path: '/dashboard', exact: true, element: <Dashboard /> },
      { path: '/veiculos', exact: true, element: <VeiculoList /> },
      { path: '/veiculos/cadastrar', exact: true, element: <VeiculoRegister /> },
      { path: '/clientes', exact: true, element: <ClientePage /> },
      { path: '/pipeline', exact: true, element: <KanbanPage /> },
      { path: '/orcamento/cadastrar', exact: true, element: <OrcamentoRegister /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },
  {
    path: '/auth',
    element: <BlankLayout />,
    children: [
      { path: '404', element: <Error /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },
];

const router = createBrowserRouter(Router);
export default router;
