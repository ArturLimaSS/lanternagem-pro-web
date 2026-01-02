import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Paper, Typography, Box } from '@mui/material';
import { OrdemServico, StatusOS } from '../../types/types';
import { KanbanCard } from './KanbanCard';

interface KanbanColumnProps {
  id: StatusOS;
  title: string;
  orders: OrdemServico[];
  color?: string; // Header color
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  id,
  title,
  orders,
  color = '#e0e0e0',
}) => {
  const { setNodeRef } = useDroppable({
    id: id,
    data: {
      type: 'Column',
      columnId: id,
    },
  });

  return (
    <Paper
      elevation={0}
      sx={{
        width: 280,
        minWidth: 280,
        backgroundColor: '#f4f5f7',
        height: 'fit-content',
        maxHeight: 'calc(100vh - 100px)',
        display: 'flex',
        flexDirection: 'column',
        mr: 2,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          borderBottom: '1px solid #ddd',
          borderTop: `4px solid ${color}`,
          borderRadius: '4px 4px 0 0',
          backgroundColor: '#fff',
        }}
      >
        <Typography variant="subtitle1" fontWeight="bold">
          {title}{' '}
          <Typography component="span" variant="caption" color="text.secondary">
            ({orders.length})
          </Typography>
        </Typography>
      </Box>

      {/* Droppable Area */}
      <Box
        ref={setNodeRef}
        sx={{
          p: 1.5,
          flexGrow: 1,
          overflowY: 'auto',
        }}
      >
        <SortableContext items={orders.map((o) => o.id)} strategy={verticalListSortingStrategy}>
          {orders.map((order) => (
            <KanbanCard key={order.id} order={order} />
          ))}
        </SortableContext>
        {orders.length === 0 && (
          <Box
            sx={{
              height: 50,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.5,
              border: '1px dashed #ccc',
              borderRadius: 1,
            }}
          >
            <Typography variant="caption">Vazio</Typography>
          </Box>
        )}
      </Box>
    </Paper>
  );
};
