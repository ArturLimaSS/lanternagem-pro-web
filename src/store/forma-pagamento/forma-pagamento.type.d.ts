export type FormaPagamentoType = {
  id?: string;
  nome?: string;
  ativo?: boolean | string | number;
  created_at?: string;
  updated_at?: string;
};

export interface FormaPagamentoState {
  isFormaPagamentoLoading: boolean;
  lista_forma_pagamento: FormaPagamentoType[];
  listarFormaPagamento: () => Promise<any>;
  cadastrarFormaPagamento: (forma_pagamento: FormaPagamentoType) => Promise<any>;
  atualizarFormaPagamento: (forma_pagamento: FormaPagamentoType) => Promise<any>;
  excluirFormaPagamento: (forma_pagamento: FormaPagamentoType) => Promise<any>;
}
