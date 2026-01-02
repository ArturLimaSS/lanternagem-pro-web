export type VeiculoType = {
  id?: string;
  placa?: string;
  modelo?: string;
  marca?: string;
  cor?: string;
  ano?: number | string;
  cliente_id?: string;
  cliente?: ClienteType;
  chassi?: string; // Para validação
  termo_responsabilidade_aceito?: boolean; // Proteção legal
};

export interface VeiculoState {
  isVeiculoLoading: boolean;
  lista_veiculo: VeiculoType[];
  listarVeiculo: () => Promise<any>;
  cadastrarVeiculo: (veiculo: VeiculoType) => Promise<any>;
  atualizarVeiculo: (veiculo: VeiculoType) => Promise<any>;
  excluirVeiculo: (veiculo: VeiculoType) => Promise<any>;
}
