import React, { useEffect, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  defaultDropAnimationSideEffects,
  DropAnimation,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Box, Typography } from '@mui/material'; // Grid v2 is nicer but Box with flex is fine for horizontal scroll
import { useKanbanStore } from '../../store/kanban/kanban.store';
import { KanbanColumn } from './KanbanColumn';
import { KanbanCard } from './KanbanCard';
import { OrdemServico, StatusOS } from '../../types/types';

const dropAnimation: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.5',
      },
    },
  }),
};

export const KanbanBoard: React.FC = () => {
  const { columns, loadKanban, moveCard } = useKanbanStore();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeOrder, setActiveOrder] = useState<OrdemServico | null>(null);

  useEffect(() => {
    loadKanban();
  }, [loadKanban]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Prevent accidental drags on click
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const findContainer = (id: string): StatusOS | undefined => {
    if (id in columns) {
      return id as StatusOS;
    }
    return (Object.keys(columns) as StatusOS[]).find((key) =>
      columns[key].find((order) => order.id === id),
    );
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const id = active.id as string;
    setActiveId(id);

    // Find the full order object for the overlay
    const container = findContainer(id);
    if (container) {
      const order = columns[container].find((o) => o.id === id);
      setActiveOrder(order || null);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    const overId = over?.id;

    if (!overId || active.id === overId) {
      return;
    }

    // Logic for "Sorting" happens visually in the Store usually if using arrayMove during drag,
    // but for moving between columns we rely on the visual overlay and final DragEnd for the commit
    // OR we can commit optimistically during dragOver.
    // For simplicity in this MVP, we will only commit on DragEnd to avoid complex state flickering without a refined specialized hook
    // However, dnd-kit examples often suggest updating state onDragOver for "items" to feel like they are moving between lists.
    // Let's implement basic "Swap" logic on DragEnd for simplicity OR implement the robust DragOver if we have the Store setup for it.
    // Our Store `moveCard` is ready. Let's stick to DragEnd for "Status Change" to be safer with business logic (triggers).
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const activeId = active.id as string;
    const overId = over?.id as string;

    if (!over) {
      setActiveId(null);
      setActiveOrder(null);
      return;
    }

    const activeContainer = findContainer(activeId);
    // If overId is a column key
    let overContainer = (
      Object.keys(columns).includes(overId) ? overId : findContainer(overId)
    ) as StatusOS;

    if (activeContainer && overContainer) {
      const activeIndex = columns[activeContainer].findIndex((o) => o.id === activeId);
      const overIndex = columns[overContainer].findIndex((o) => o.id === overId);

      // If dropped on the column itself, assume end of list
      let newIndex;
      if (Object.keys(columns).includes(overId)) {
        newIndex = columns[overContainer].length + 1;
      } else {
        // Dropped on another card
        const isBelowOverItem =
          over &&
          active.rect.current.translated &&
          active.rect.current.translated.top > over.rect.top + over.rect.height;

        const modifier = isBelowOverItem ? 1 : 0;
        newIndex = overIndex >= 0 ? overIndex + modifier : columns[overContainer].length + 1;
      }

      if (activeContainer !== overContainer || activeIndex !== newIndex) {
        moveCard(activeId, activeContainer, overContainer, newIndex);
      }
    }

    setActiveId(null);
    setActiveOrder(null);
  };

  const columnOrder: StatusOS[] = [
    'Patio',
    'Orcamento',
    'Funilaria',
    'Pintura',
    'Montagem',
    'Qualidade',
    'Pronto',
  ];
  const columnColors: Record<StatusOS, string> = {
    Patio: '#607d8b',
    Orcamento: '#ff9800',
    Funilaria: '#f44336',
    Pintura: '#9c27b0',
    Montagem: '#3f51b5',
    Qualidade: '#00bcd4',
    Pronto: '#4caf50',
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ flexGrow: 1, overflowX: 'auto', p: 2, display: 'flex', alignItems: 'flex-start' }}>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          {columnOrder.map((status) => (
            <KanbanColumn
              key={status}
              id={status}
              title={status}
              orders={columns[status]}
              color={columnColors[status]}
            />
          ))}

          <DragOverlay dropAnimation={dropAnimation}>
            {activeOrder ? (
              <div style={{ transform: 'rotate(3deg)' }}>
                {' '}
                {/* Cute effect */}
                <KanbanCard order={activeOrder} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </Box>
    </Box>
  );
};
