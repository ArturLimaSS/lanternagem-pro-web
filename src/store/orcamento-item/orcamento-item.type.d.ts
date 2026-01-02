export interface OrcamentoItemType {
  id?: string;
  orcamento_id?: string | number;
  nome?: string;
  quantidade?: number;
  valor?: number;
  item_aprovado?: boolean | string | number;

  ativo?: boolean | string | number;
  created_at?: string;
  updated_at?: string;
}

export interface OrcamentoItemStore {
  lista_orcamento_item: OrcamentoItemType[];
  listarOrcamentoItem: () => Promise<void>;
  cadastrarOrcamentoItem: (orcamento_item: OrcamentoItemType) => Promise<void>;
  atualizarOrcamentoItem: (orcamento_item: OrcamentoItemType) => Promise<void>;
  excluirOrcamentoItem: (orcamento_item: OrcamentoItemType) => Promise<void>;
}
