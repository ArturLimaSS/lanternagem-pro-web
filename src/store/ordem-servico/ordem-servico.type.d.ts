export type OrdemServicoType = {
  id?: string;
  cliente_id?: string;
  veiculo_id?: string;
  status?: string;
  data?: string;
  valor?: number;
  desconto?: number;
  forma_pagamento_id?: string;
  ativo?: boolean | string | number;
  created_at?: string;
  updated_at?: string;

  cliente?: ClienteType;
  veiculo?: VeiculoType;
  forma_pagamento?: FormaPagamentoType;
};
