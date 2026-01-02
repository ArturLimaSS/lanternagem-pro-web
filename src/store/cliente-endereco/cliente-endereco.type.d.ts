export interface ClienteEnderecoType {
  id?: string;
  cliente_id: string;
  titulo: string;
  cep: string;
  logradouro: string;
  bairro: string;
  cidade: string;
  uf: string;
  numero: string;
  complemento: string;
  principal: boolean | string | number;
}

export interface PayloadClienteEndereco {
  cliente_id: string;
}

export interface ClienteEnderecoState {
  isClienteEnderecoLoading: boolean;
  lista_cliente_endereco: ClienteEnderecoType[];
  listarClienteEndereco: (payload: PayloadClienteEndereco) => Promise<any>;
  cadastrarClienteEndereco: (payload: ClienteEnderecoType[]) => Promise<any>;
  atualizarClienteEndereco: (payload: ClienteEnderecoType[]) => Promise<any>;
  excluirClienteEndereco: (payload: ClienteEnderecoType) => Promise<any>;
}
