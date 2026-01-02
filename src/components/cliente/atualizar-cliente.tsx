import React, { useState, useEffect } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useMediaQuery,
  useTheme,
  IconButton,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { useClienteStore } from '../../store/cliente/cliente.store';
import { ClienteForm } from './cliente.form';
import { ClienteType } from '../../store/cliente/cliente.type';

interface AtualizarClienteProps {
  cliente: ClienteType;
  mode?: 'button' | 'icon' | 'menuitem';
  onCloseMenu?: () => void;
}

export const AtualizarCliente: React.FC<AtualizarClienteProps> = ({
  cliente,
  mode = 'icon',
  onCloseMenu,
}) => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { atualizarCliente, isClienteLoading } = useClienteStore();

  const [formData, setFormData] = useState<Partial<ClienteType>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open && cliente) {
      setFormData({ ...cliente });
    }
  }, [open, cliente]);

  const handleClickOpen = () => {
    setOpen(true);
    if (onCloseMenu) onCloseMenu();
  };

  const handleClose = () => {
    setOpen(false);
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
    if (cliente.id) {
      await atualizarCliente(cliente.id, formData);
      handleClose();
    }
  };

  const renderTrigger = () => {
    if (mode === 'button') {
      return (
        <Button variant="outlined" startIcon={<EditIcon />} onClick={handleClickOpen}>
          Editar
        </Button>
      );
    }
    if (mode === 'menuitem') {
      return (
        <MenuItem onClick={handleClickOpen}>
          <ListItemIcon>
            <EditIcon font />
          </ListItemIcon>
          <ListItemText>Editar</ListItemText>
        </MenuItem>
      );
    }
    return (
      <IconButton color="primary" onClick={handleClickOpen}>
        <EditIcon />
      </IconButton>
    );
  };

  return (
    <>
      {renderTrigger()}
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="atualizar-cliente-title"
        maxWidth="md"
        fullWidth
      >
        <DialogTitle id="atualizar-cliente-title">Editar Cliente</DialogTitle>
        <DialogContent>
          <ClienteForm formData={formData} handleChange={handleChange} errors={errors} />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose} disabled={isClienteLoading} color="inherit">
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={isClienteLoading} variant="contained" autoFocus>
            {isClienteLoading ? 'Salvando...' : 'Salvar Alterações'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
