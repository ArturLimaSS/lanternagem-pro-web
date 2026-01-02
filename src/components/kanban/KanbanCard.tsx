import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import WarningIcon from '@mui/icons-material/Warning';
import { OrdemServico } from '../../types/types';

interface KanbanCardProps {
  order: OrdemServico;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({ order }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: order.id,
    data: {
      type: 'Order',
      order,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    touchAction: 'none', // Important for mobile dnd
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Card sx={{ mb: 1.5, cursor: 'grab', '&:hover': { boxShadow: 3 } }}>
        <CardContent sx={{ p: '12px !important' }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              mb: 1,
            }}
          >
            <Typography variant="subtitle2" component="div" sx={{ fontWeight: 'bold' }}>
              {order.veiculo?.placa || 'Sem Placa'}
            </Typography>
            {order.flag_parado_peca && (
              <Chip
                icon={<WarningIcon style={{ color: 'orange' }} />}
                label="Peça"
                color="warning"
                variant="outlined"
                sx={{ height: 20, fontSize: '0.65rem' }}
              />
            )}
          </Box>

          <Typography variant="body2" color="text.secondary" noWrap>
            {order.veiculo?.modelo} - {order.veiculo?.cor}
          </Typography>
          <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5 }}>
            {order.veiculo?.cliente?.nome.split(' ')[0] || 'Cliente'}
          </Typography>

          {order.status_financeiro !== 'Pago' && order.status === 'Pronto' && (
            <Chip
              label="Pend. Financeiro"
              color="error"
              sx={{ mt: 1, height: 20, fontSize: '0.65rem' }}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
};
