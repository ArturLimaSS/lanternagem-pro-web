import React from 'react';
import { Box } from '@mui/material';
import { CadastrarVeiculo } from '../../components/veiculo/cadastrar-veiculo';
import PageContainer from '../../components/container/PageContainer';

const VeiculoRegister = () => {
  return (
    <PageContainer title="Cadastrar Veículo" description="Novo cadastro e vistoria de entrada">
      <Box>
        <CadastrarVeiculo />
      </Box>
    </PageContainer>
  );
};

export default VeiculoRegister;
