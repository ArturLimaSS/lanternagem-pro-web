import type { ClientePerfilType } from '../cliente-perfil/cliente-perfil.type';

export interface ClienteContatoType {
  cliente_id?: string;
  principal?: boolean;
  email?: string;
  telefone?: string;
}

export interface PayloadClienteContato {
  cliente_id: string;
}

export interface ClienteContatoState {
  isClienteContatoLoading: boolean;
  lista_cliente_contato: ClienteContatoType[];
  listarClienteContato: (payload: PayloadClienteContato) => Promise<any>;
  cadastrarClienteContato: (payload: ClienteContatoType[]) => Promise<any>;
  atualizarClienteContato: (payload: ClienteContatoType[]) => Promise<any>;
  excluirClienteContato: (payload: ClienteContatoType) => Promise<any>;
}
