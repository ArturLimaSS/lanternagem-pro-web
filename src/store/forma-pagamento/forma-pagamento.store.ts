import { create } from 'zustand';
import { FormaPagamentoState, FormaPagamentoType } from './forma-pagamento.type';
import { api } from 'src/constants/endpoints';
import { ReturnError } from 'src/utils/functions';

export const useFormaPagamento = create<FormaPagamentoState>((set) => ({
  isFormaPagamentoLoading: false,
  lista_forma_pagamento: [],
  listarFormaPagamento: async () => {
    set({ isFormaPagamentoLoading: true });
    try {
      const response = await api.get('/v1/forma-pagamento/listar');
      set({
        lista_forma_pagamento: response.data.data.lista_forma_pagamento,
        isFormaPagamentoLoading: false,
      });
      return response;
    } catch (error) {
      set({ isFormaPagamentoLoading: false });
      return ReturnError(error);
    }
  },
  cadastrarFormaPagamento: async (forma_pagamento: FormaPagamentoType) => {
    set({ isFormaPagamentoLoading: true });
    try {
      const response = await api.post('/v1/forma-pagamento/cadastrar', forma_pagamento);
      set({ isFormaPagamentoLoading: false });
      return response;
    } catch (error) {
      set({ isFormaPagamentoLoading: false });
      return ReturnError(error);
    }
  },
  atualizarFormaPagamento: async (forma_pagamento: FormaPagamentoType) => {
    set({ isFormaPagamentoLoading: true });
    try {
      const response = await api.put('/v1/forma-pagamento/atualizar', forma_pagamento);
      set({ isFormaPagamentoLoading: false });
      return response;
    } catch (error) {
      set({ isFormaPagamentoLoading: false });
      return ReturnError(error);
    }
  },
  excluirFormaPagamento: async (forma_pagamento: FormaPagamentoType) => {
    set({ isFormaPagamentoLoading: true });
    try {
      const response = await api.put('/v1/forma-pagamento/excluir', forma_pagamento);
      set({ isFormaPagamentoLoading: false });
      return response;
    } catch (error) {
      set({ isFormaPagamentoLoading: false });
      return ReturnError(error);
    }
  },
}));
