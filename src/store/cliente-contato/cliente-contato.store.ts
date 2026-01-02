import { api } from 'src/constants/endpoints';
import { ReturnError } from 'src/utils/functions';
import { create } from 'zustand';
import type {
  ClienteContatoState,
  ClienteContatoType,
  PayloadClienteContato,
} from './cliente-contato.type';

export const useClienteContato = create<ClienteContatoState>((set) => ({
  isClienteContatoLoading: false,
  lista_cliente_contato: [],
  listarClienteContato: async (payload: PayloadClienteContato) => {
    set({ isClienteContatoLoading: true });
    try {
      const response = await api.get('/v1/cliente-contato/listar', { params: payload });
      set({
        isClienteContatoLoading: false,
        lista_cliente_contato: response.data.data.lista_cliente_contato,
      });
      return response;
    } catch (error) {
      set({ isClienteContatoLoading: false });
      return ReturnError(error);
    }
  },
  cadastrarClienteContato: async (payload: ClienteContatoType) => {
    set({ isClienteContatoLoading: true });
    try {
      const response = await api.post('/v1/cliente-contato/cadastrar', payload);
      set({ isClienteContatoLoading: false });
      return response;
    } catch (error) {
      set({ isClienteContatoLoading: false });
      return ReturnError(error);
    }
  },
  atualizarClienteContato: async (payload: ClienteContatoType) => {
    set({ isClienteContatoLoading: true });
    try {
      const response = await api.put('/v1/cliente-contato/atualizar', payload);
      set({ isClienteContatoLoading: false });
      return response;
    } catch (error) {
      set({ isClienteContatoLoading: false });
      return ReturnError(error);
    }
  },
  excluirClienteContato: async (payload: ClienteContatoType) => {
    set({ isClienteContatoLoading: true });
    try {
      const response = await api.put('/v1/cliente-contato/excluir', payload);
      set({ isClienteContatoLoading: false });
      return response;
    } catch (error) {
      set({ isClienteContatoLoading: false });
      return ReturnError(error);
    }
  },
}));
