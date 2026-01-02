export interface TipoFunilDeVendas {
  nome: string;
  id: string;
}

export const tipoFunilDeVendas: TipoFunilDeVendas[] = [
  {
    nome: 'Vendas',
    id: 'vendas',
  },
  {
    nome: 'Pos-venda',
    id: 'posvenda',
  },
];

export interface PermissaoType {
  nome: string;
  id: string;
  value: number;
}

export const permissoesCRM: PermissaoType[] = [
  {
    nome: 'Criar Leads',
    id: '2b8e7854-0622-4e64-a9da-20cf20d9dcd3',
    value: 1,
  },
  {
    nome: 'Editar Leads',
    id: 'f4c6f0ad-f030-44b9-b295-bbcf5ed3edd9',
    value: 2,
  },
  {
    nome: 'Excluir Leads',
    id: '4eb8ccb9-cb13-4fb4-9fff-39b93483b464',
    value: 3,
  },
  {
    nome: 'Relatórios de Funil',
    id: '1998f22a-06f4-4fcc-8d53-eaf439258329',
    value: 4,
  },
  {
    nome: 'Visualizar Leads',
    id: '2dae91df-bbdc-4ec9-b777-44655d05e4dc',
    value: 5,
  },
];
