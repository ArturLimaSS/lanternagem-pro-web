import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useClienteStore } from '../../store/cliente/cliente.store';
import { ClienteForm } from './cliente.form';

export const CadastrarCliente: React.FC = () => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { cadastrarCliente, isClienteLoading } = useClienteStore();

  const initialData = {
    nome: '',
    cpf_cnpj: '',
    telefone: '',
    email: '',
    tipo_pessoa: 'Fisica',
    endereco: '',
    cidade: '',
    estado: 'SP',
    cep: '',
    observacoes: '',
  };

  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setFormData(initialData);
    setErrors({});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>,
  ) => {
    const name = e.target.name as string;
    const value = e.target.value;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nome) newErrors.nome = 'Nome é obrigatório';
    if (!formData.cpf_cnpj) newErrors.cpf_cnpj = 'CPF/CNPJ é obrigatório';
    if (!formData.telefone) newErrors.telefone = 'Telefone é obrigatório';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    await cadastrarCliente(formData as any); // Cast for strict typing vs loose form mock
    handleClose();
  };

  return (
    <>
      <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={handleClickOpen}>
        Novo Cliente
      </Button>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="cadastrar-cliente-title"
        maxWidth="md"
        fullWidth
      >
        <DialogTitle id="cadastrar-cliente-title">Cadastrar Novo Cliente</DialogTitle>
        <DialogContent>
          <ClienteForm formData={formData} handleChange={handleChange} errors={errors} />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose} disabled={isClienteLoading} color="inherit">
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={isClienteLoading} variant="contained" autoFocus>
            {isClienteLoading ? 'Salvando...' : 'Cadastrar'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
