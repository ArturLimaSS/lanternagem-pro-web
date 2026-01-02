import { create } from 'zustand';
import { VeiculoState, type VeiculoType } from './veiculo.type';
import { api } from 'src/constants/endpoints';
import { ReturnError } from 'src/utils/functions';

export const useVeiculoStore = create<VeiculoState>((set) => ({
  isVeiculoLoading: false,
  lista_veiculo: [],
  listarVeiculo: async () => {
    set({ isVeiculoLoading: true });
    try {
      const response = await api.get('/v1/veiculo/listar');
      set({ lista_veiculo: response.data.data.lista_veiculo, isVeiculoLoading: false });
    } catch (error) {
      set({ isVeiculoLoading: false });
      return ReturnError(error);
    }
  },

  cadastrarVeiculo: async (veiculoData) => {
    set({ isVeiculoLoading: true });
    try {
      const response = await api.post(`/v1/veiculo/cadastrar`, veiculoData);
      set({ isVeiculoLoading: false });
      return response;
    } catch (error) {
      set({ isVeiculoLoading: false });
      return ReturnError(error);
    }
  },

  atualizarVeiculo: async (veiculoAtualizado) => {
    set({ isVeiculoLoading: true });
    try {
      const response = await api.put(`/v1/veiculo/atualizar`, veiculoAtualizado);
      set({ isVeiculoLoading: false });
      return response;
    } catch (error) {
      set({ isVeiculoLoading: false });
      return ReturnError(error);
    }
  },

  excluirVeiculo: async (veiculo: VeiculoType) => {
    set({ isVeiculoLoading: true });
    try {
      const response = await api.put(`/v1/veiculo/excluir`, veiculo);
      set({ isVeiculoLoading: false });
      return response;
    } catch (error) {
      set({ isVeiculoLoading: false });
      return ReturnError(error);
    }
  },
}));
