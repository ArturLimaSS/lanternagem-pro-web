import React from 'react';
import { Box, Button, Typography, Stack } from '@mui/material';
import { ListaVeiculo } from '../../components/veiculo/lista-veiculo';
import PageContainer from '../../components/container/PageContainer';
import DashboardCard from '../../components/shared/DashboardCard';
import { Link } from 'react-router';
import AddIcon from '@mui/icons-material/Add';

const VeiculoList = () => {
  return (
    <PageContainer title="Veículos" description="Gestão de Veículos">
      <DashboardCard title="Listagem de Veículos">
        <Box>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="subtitle1">Gerencie os veículos cadastrados</Typography>
            <Button
              component={Link}
              to="/veiculos/cadastrar"
              variant="contained"
              startIcon={<AddIcon />}
            >
              Novo Veículo
            </Button>
          </Stack>
          <ListaVeiculo />
        </Box>
      </DashboardCard>
    </PageContainer>
  );
};

export default VeiculoList;
