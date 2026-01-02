import axios from 'axios';
import { permissoesCRM } from './mock/mock';
import type { ClienteType } from 'src/store/cliente/cliente.type';
import type { ClienteContatoType } from 'src/store/cliente-contato/cliente-contato.type';

export const ReturnError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return error.response;
  } else {
    return {
      status: 500,
    };
  }
};

export const VerificaPermissao = (value: number) => {
  const perfilAcesso = JSON.parse(localStorage.getItem('perfil_acesso') ?? '');
  const id = permissoesCRM?.find((item) => item.value === value)?.id;
  return !perfilAcesso?.crm?.includes(String(id));
};

export const handleGetClienteContatoPrincipal = (
  cliente: ClienteType,
): ClienteContatoType | undefined => {
  const contato = cliente?.cliente_contato?.find((item) => item.principal == true);
  return contato;
};
