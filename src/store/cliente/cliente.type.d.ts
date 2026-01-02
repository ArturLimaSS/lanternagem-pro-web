import type { ClienteContatoType } from '../cliente-contato/cliente-contato.type';
import type { ClienteEnderecoType } from '../cliente-endereco/cliente-endereco.type';

export interface ClienteType {
  id?: string;
  nome?: string;
  documento?: string;
  tipo_pessoa?: 'Fisica' | 'Juridica';
  observacoes?: string;
  created_at?: string;
  updated_at?: string;

  cliente_endereco?: ClienteEnderecoType[];
  cliente_contato?: ClienteContatoType[];
}

export interface ClienteState {
  lista_cliente: ClienteType[];
  isClienteLoading: boolean;
  listarCliente: () => Promise<any>;
  cadastrarCliente: (cliente: ClienteType) => Promise<any>;
  atualizarCliente: (cliente: ClienteType) => Promise<any>;
  excluirCliente: (cliente: ClienteType) => Promise<any>;
}
