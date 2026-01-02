export interface OrcamentoType {
  id?: string;
  cliente_id?: string | number;
  veiculo_id?: string | number;
  status?: string;
  data?: string;
  valor?: number;

  ativo?: boolean | string | number;
  created_at?: string;
  updated_at?: string;

  orcamento_item?: OrcamentoItemType[];
  cliente?: ClienteType;
  veiculo?: VeiculoType;
}

export interface OrcamentoState {
  isOrcamentoLoading: boolean;
  lista_orcamento: OrcamentoType[];
  listarOrcamento: () => Promise<any>;
  cadastrarOrcamento: (orcamento: OrcamentoType) => Promise<any>;
  atualizarOrcamento: (orcamento: OrcamentoType) => Promise<any>;
  excluirOrcamento: (orcamento: OrcamentoType) => Promise<any>;
}
