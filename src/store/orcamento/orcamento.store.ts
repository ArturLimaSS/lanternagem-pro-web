import { create } from 'zustand';
import type { OrcamentoState, OrcamentoType } from './orcamento.type';
import { ReturnError } from 'src/utils/functions';
import { api } from 'src/constants/endpoints';

export const useOrcamento = create<OrcamentoState>((set) => ({
  isOrcamentoLoading: false,
  lista_orcamento: [],
  listarOrcamento: async () => {
    set({ isOrcamentoLoading: true });
    try {
      const response = await api.get('/v1/orcamento/listar');
      set({
        lista_orcamento: response.data.data.lista_orcamento,
        isOrcamentoLoading: false,
      });
      return response;
    } catch (error) {
      set({ isOrcamentoLoading: false });
      return ReturnError(error);
    }
  },
  cadastrarOrcamento: async (orcamento: OrcamentoType) => {
    set({ isOrcamentoLoading: true });
    try {
      const response = await api.post('/v1/orcamento/cadastrar', orcamento);
      set({ isOrcamentoLoading: false });
      return response;
    } catch (error) {
      set({ isOrcamentoLoading: false });
      return ReturnError(error);
    }
  },
  atualizarOrcamento: async (orcamento: OrcamentoType) => {
    set({ isOrcamentoLoading: true });
    try {
      const response = await api.put('/v1/orcamento/atualizar', orcamento);
      set({ isOrcamentoLoading: false });
      return response;
    } catch (error) {
      set({ isOrcamentoLoading: false });
      return ReturnError(error);
    }
  },
  excluirOrcamento: async (orcamento: OrcamentoType) => {
    set({ isOrcamentoLoading: true });
    try {
      const response = await api.put('/v1/orcamento/excluir', orcamento);
      set({ isOrcamentoLoading: false });
      return response;
    } catch (error) {
      set({ isOrcamentoLoading: false });
      return ReturnError(error);
    }
  },
}));
