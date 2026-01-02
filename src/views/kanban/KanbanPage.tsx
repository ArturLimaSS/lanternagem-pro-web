import React from 'react';
import { Box } from '@mui/material';
import { KanbanBoard } from '../../components/kanban/KanbanBoard';
import PageContainer from '../../components/container/PageContainer';

const KanbanPage = () => {
  return (
    <PageContainer title="Pipeline" description="Gestão Visual de Serviços">
      <Box>
        <Box sx={{ height: 'calc(100vh - 200px)', width: '100%' }}>
          <KanbanBoard />
        </Box>
      </Box>
    </PageContainer>
  );
};

export default KanbanPage;
