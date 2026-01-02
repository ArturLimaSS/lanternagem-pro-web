import React, { useEffect } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Button,
  Box,
  IconButton,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useClienteStore } from '../../store/cliente/cliente.store';
import { AtualizarCliente } from './atualizar-cliente';
import { CadastrarCliente } from './cadastrar-cliente';

export const ListaCliente: React.FC = () => {
  const { lista_cliente, listarCliente, excluirCliente, isClienteLoading } = useClienteStore();

  useEffect(() => {
    listarCliente();
  }, [listarCliente]);

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      await excluirCliente(id);
    }
  };

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden', p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          Gerenciamento de Clientes
        </Typography>
        <CadastrarCliente />
      </Box>

      <TableContainer sx={{ maxHeight: 600 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              <TableCell>Nome</TableCell>
              <TableCell>Telefone</TableCell>
              <TableCell>Cidade/UF</TableCell>
              <TableCell>Tipo</TableCell>
              <TableCell align="right">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {lista_cliente.map((cliente) => (
              <TableRow hover role="checkbox" tabIndex={-1} key={cliente.id}>
                <TableCell sx={{ fontWeight: 'bold' }}>
                  {cliente.nome}
                  <Typography variant="caption" display="block" color="textSecondary">
                    {cliente.cpf_cnpj}
                  </Typography>
                </TableCell>
                <TableCell>{cliente.telefone}</TableCell>
                <TableCell>
                  {cliente.cidade} - {cliente.estado}
                </TableCell>
                <TableCell>{cliente.tipo_pessoa}</TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                    <AtualizarCliente cliente={cliente} />
                    <IconButton color="error" onClick={() => handleDelete(cliente.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
            {lista_cliente.length === 0 && !isClienteLoading && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                  <Typography variant="body1" color="textSecondary">
                    Nenhum cliente cadastrado.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};
