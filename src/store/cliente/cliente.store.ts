import { create } from 'zustand';
import { ClienteState, ClienteType } from './cliente.type';
import { api } from 'src/constants/endpoints';
import { ReturnError } from 'src/utils/functions';

export const useCliente = create<ClienteState>((set) => ({
  lista_cliente: [],
  isClienteLoading: false,
  listarCliente: async () => {
    set({ isClienteLoading: true });
    try {
      const response = await api.get('/v1/cliente/listar');
      set({ lista_cliente: response.data.data.lista_cliente, isClienteLoading: false });
    } catch (error) {
      set({ isClienteLoading: false });
      return ReturnError(error);
    }
  },

  cadastrarCliente: async (cliente: ClienteType) => {
    set({ isClienteLoading: true });
    try {
      const response = await api.post('/v1/cliente/cadastrar', cliente);
      set({ isClienteLoading: false });
      return response;
    } catch (error) {
      set({ isClienteLoading: false });
      return ReturnError(error);
    }
  },

  atualizarCliente: async (cliente: ClienteType) => {
    set({ isClienteLoading: true });
    try {
      const response = await api.put('/v1/cliente/atualizar', cliente);
      set({ isClienteLoading: false });
      return response;
    } catch (error) {
      set({ isClienteLoading: false });
      return ReturnError(error);
    }
  },
  excluirCliente: async (cliente: ClienteType) => {
    set({ isClienteLoading: true });
    try {
      const response = await api.put('/v1/cliente/excluir', cliente);
      set({ isClienteLoading: false });
      return response;
    } catch (error) {
      set({ isClienteLoading: false });
      return ReturnError(error);
    }
  },
}));
