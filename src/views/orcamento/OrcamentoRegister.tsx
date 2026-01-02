import React from 'react';
import PageContainer from '../../components/container/PageContainer';
import { Typography, Paper } from '@mui/material';

const OrcamentoRegister = () => {
  return (
    <PageContainer title="Novo Orçamento" description="Cadastrar novo orçamento">
      <Paper sx={{ p: 4, mt: 2 }}>
        <Typography variant="h5">Funcionalidade de Orçamento em Desenvolvimento</Typography>
        <Typography>Em breve você poderá cadastrar orçamentos aqui.</Typography>
      </Paper>
    </PageContainer>
  );
};

export default OrcamentoRegister;
