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
  Chip,
} from '@mui/material';
import { useVeiculoStore } from '../../store/veiculo/veiculo.store';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export const ListaVeiculo: React.FC = () => {
  const { lista_veiculo, listarVeiculo, excluirVeiculo, isVeiculoLoading } = useVeiculoStore();

  useEffect(() => {
    listarVeiculo();
  }, [listarVeiculo]);

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden', p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Veículos Cadastrados
      </Typography>

      <TableContainer sx={{ maxHeight: 600 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              <TableCell>Placa</TableCell>
              <TableCell>Modelo</TableCell>
              <TableCell>Cliente</TableCell>
              <TableCell>Ano</TableCell>
              <TableCell>Chassi Validado</TableCell>
              <TableCell align="right">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {lista_veiculo.map((veiculo) => (
              <TableRow hover role="checkbox" tabIndex={-1} key={veiculo.id}>
                <TableCell sx={{ fontWeight: 'bold' }}>{veiculo.placa}</TableCell>
                <TableCell>
                  {veiculo.modelo} - {veiculo.cor}
                </TableCell>
                <TableCell>{veiculo.cliente?.nome}</TableCell>
                <TableCell>{veiculo.ano}</TableCell>
                <TableCell>
                  {veiculo.chassi ? (
                    <Chip label="OK" color="success" />
                  ) : (
                    <Chip label="Pendente" color="warning" />
                  )}
                </TableCell>
                <TableCell align="right">
                  <Button startIcon={<EditIcon />}>Editar</Button>
                  <Button
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => excluirVeiculo(veiculo.id)}
                  >
                    Excluir
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {lista_veiculo.length === 0 && !isVeiculoLoading && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  Nenhum veículo encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};
