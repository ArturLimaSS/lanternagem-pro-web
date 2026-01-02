import { api } from 'src/constants/endpoints';
import { ReturnError } from 'src/utils/functions';
import { create } from 'zustand';
import type {
  ClienteEnderecoState,
  ClienteEnderecoType,
  PayloadClienteEndereco,
} from './cliente-endereco.type';

export const useClienteEndereco = create<ClienteEnderecoState>((set) => ({
  isClienteEnderecoLoading: false,
  lista_cliente_endereco: [],
  listarClienteEndereco: async (payload: PayloadClienteEndereco) => {
    set({ isClienteEnderecoLoading: true });
    try {
      const response = await api.get('/v1/cliente-endereco/listar', { params: payload });
      set({
        isClienteEnderecoLoading: false,
        lista_cliente_endereco: response.data.data.lista_cliente_endereco,
      });
      return response;
    } catch (error) {
      set({ isClienteEnderecoLoading: false });
      return ReturnError(error);
    }
  },
  cadastrarClienteEndereco: async (payload: ClienteEnderecoType) => {
    set({ isClienteEnderecoLoading: true });
    try {
      const response = await api.post('/v1/cliente-endereco/cadastrar', payload);
      set({ isClienteEnderecoLoading: false });
      return response;
    } catch (error) {
      set({ isClienteEnderecoLoading: false });
      return ReturnError(error);
    }
  },
  atualizarClienteEndereco: async (payload: ClienteEnderecoType) => {
    set({ isClienteEnderecoLoading: true });
    try {
      const response = await api.put('/v1/cliente-endereco/atualizar', payload);
      set({ isClienteEnderecoLoading: false });
      return response;
    } catch (error) {
      set({ isClienteEnderecoLoading: false });
      return ReturnError(error);
    }
  },
  excluirClienteEndereco: async (payload: ClienteEnderecoType) => {
    set({ isClienteEnderecoLoading: true });
    try {
      const response = await api.put('/v1/cliente-endereco/excluir', payload);
      set({ isClienteEnderecoLoading: false });
      return response;
    } catch (error) {
      set({ isClienteEnderecoLoading: false });
      return ReturnError(error);
    }
  },
}));
