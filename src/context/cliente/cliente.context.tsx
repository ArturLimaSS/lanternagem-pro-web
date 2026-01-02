import { createContext, useContext, useState } from 'react';
import CustomDialog from 'src/components/forms/theme-elements/CustomDialog';

import {
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Tabs,
  Tab,
  Box,
  Typography,
  IconButton,
  Paper,
  FormControlLabel,
  Radio,
} from '@mui/material';
import {
  IconUser,
  IconMapPin,
  IconCalendar,
  IconTrash,
  IconPlus,
  IconHandClick,
} from '@tabler/icons-react';
import type { ClienteContatoType } from 'src/store/cliente-contato/cliente-contato.type';
import type { ClienteEnderecoType } from 'src/store/cliente-endereco/cliente-endereco.type';
import type { ClienteType } from 'src/store/cliente/cliente.type';
import { swalErro, swalSucesso } from 'src/utils/swal';
import { viaCep } from 'src/utils/viacep';
import { apenasNumerosInteiros, cnpjMask, cpfMask } from 'src/utils/masks';
import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';
import CustomFormLabel from 'src/components/forms/theme-elements/CustomFormLabel';
import { useCliente } from 'src/store/cliente/cliente.store';
import {
  clienteContatoInitialData,
  ClienteForm,
  itemEnderecoVazio,
} from 'src/components/cliente/cliente.form';

const initialClienteData: ClienteType = {
  nome: '',
  tipo_pessoa: 'Fisica',
  documento: '',
};

interface ClienteContextType {
  onCadastraCliente: () => void;
}

const ClienteContext = createContext<ClienteContextType | null>(null);

export const ClienteProvider = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const { cadastrarCliente, listarCliente } = useCliente();

  const [clienteData, setClienteData] = useState<ClienteType>(initialClienteData);
  const [clienteContato, setClienteContato] = useState<ClienteContatoType[]>([]);

  const [clienteEndereco, setClienteEndereco] = useState<ClienteEnderecoType[]>([]);

  const onCadastraCliente = () => {
    setClienteEndereco([itemEnderecoVazio]);
    setOpen(true);
    setClienteContato([clienteContatoInitialData]);
  };

  const onClose = () => {
    setOpen(false);
    setClienteData(initialClienteData);

    setClienteEndereco([]);
  };

  const handleSubmit = async () => {
    const payload = {
      cliente: clienteData,
      cliente_endereco: clienteEndereco,
      cliente_contato: clienteContato,
    };

    const response = await cadastrarCliente(payload);

    if (response.status == '200') {
      swalSucesso('Cliente cadastrado com sucesso!');
      listarCliente();
      onClose();
    } else {
      swalErro('Ocorreu um erro ao tentar cadastrar o cliente');
    }
  };
  return (
    <ClienteContext.Provider
      value={{
        onCadastraCliente,
      }}
    >
      <CustomDialog open={open} maxWidth="lg" fullWidth onClose={onClose}>
        <DialogTitle>Cadastrar Cliente</DialogTitle>

        <ClienteForm
          cliente={clienteData}
          setCliente={setClienteData}
          clienteContato={clienteContato}
          setClienteContato={setClienteContato}
          clienteEndereco={clienteEndereco}
          setClienteEndereco={setClienteEndereco}
        />

        <DialogActions sx={{ p: 3 }}>
          <Button onClick={onClose} variant="outlined">
            Cancelar
          </Button>
          <Button variant="contained" onClick={handleSubmit}>
            Salvar Cliente
          </Button>
        </DialogActions>
      </CustomDialog>

      {children}
    </ClienteContext.Provider>
  );
};

export const useClienteContext = () => {
  const context = useContext(ClienteContext);
  if (!context) {
    throw new Error('useClienteContext must be used within a ClienteProvider');
  }
  return context;
};
