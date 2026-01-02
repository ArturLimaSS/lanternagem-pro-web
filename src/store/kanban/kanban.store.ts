import { create } from 'zustand';
import { OrdemServico, StatusOS } from '../../types/types';

export interface KanbanState {
  columns: Record<StatusOS, OrdemServico[]>;
  isLoading: boolean;
  moveCard: (cardId: string, fromStatus: StatusOS, toStatus: StatusOS, newIndex: number) => void;
  loadKanban: () => Promise<void>;
}

const mockOrders: OrdemServico[] = [
  {
    id: 'os1',
    numero_os: '1001',
    veiculo_id: '1',
    veiculo: {
      id: '1',
      placa: 'ABC-1234',
      modelo: 'Civic',
      marca: 'Honda',
      cor: 'Preto',
      ano: 2020,
      cliente_id: 'c1',
      cliente: {
        id: 'c1',
        nome: 'João Silva',
        telefone: '11999999999',
        cpf_cnpj: '123.456.789-00',
      },
    },
    status: 'Patio',
    status_financeiro: 'Pendente',
    pecas: [],
    servicos: [],
    total_pecas: 0,
    total_servicos: 0,
    total_geral: 0,
    data_criacao: new Date().toISOString(),
    flag_parado_peca: false,
  },
  {
    id: 'os2',
    numero_os: '1002',
    veiculo_id: '2',
    veiculo: {
      id: '2',
      placa: 'XYZ-9876',
      modelo: 'Gol',
      marca: 'VW',
      cor: 'Branco',
      ano: 2018,
      cliente_id: 'c2',
      cliente: {
        id: 'c2',
        nome: 'Maria Souza',
        telefone: '11888888888',
        cpf_cnpj: '987.654.321-00',
      },
    },
    status: 'Funilaria',
    status_financeiro: 'Pendente',
    pecas: [],
    servicos: [],
    total_pecas: 0,
    total_servicos: 0,
    total_geral: 0,
    data_criacao: new Date().toISOString(),
    flag_parado_peca: true,
  },
];

export const useKanbanStore = create<KanbanState>((set, get) => ({
  columns: {
    Patio: [],
    Orcamento: [],
    Funilaria: [],
    Pintura: [],
    Montagem: [],
    Qualidade: [],
    Pronto: [],
  },
  isLoading: false,

  loadKanban: async () => {
    set({ isLoading: true });
    // Simulate loading and distributing orders into columns
    await new Promise((r) => setTimeout(r, 500));

    const newColumns: Record<StatusOS, OrdemServico[]> = {
      Patio: [],
      Orcamento: [],
      Funilaria: [],
      Pintura: [],
      Montagem: [],
      Qualidade: [],
      Pronto: [],
    };

    mockOrders.forEach((order) => {
      if (newColumns[order.status]) {
        newColumns[order.status].push(order);
      }
    });

    set({ columns: newColumns, isLoading: false });
  },

  moveCard: (cardId, fromStatus, toStatus, newIndex) => {
    set((state) => {
      const startColumn = [...state.columns[fromStatus]];
      const finishColumn = [...state.columns[toStatus]];

      const cardIndex = startColumn.findIndex((c) => c.id === cardId);
      if (cardIndex === -1) return state;

      const [movedCard] = startColumn.splice(cardIndex, 1);

      // Update status
      movedCard.status = toStatus;

      if (fromStatus === toStatus) {
        startColumn.splice(newIndex, 0, movedCard);
        return {
          columns: {
            ...state.columns,
            [fromStatus]: startColumn,
          },
        };
      } else {
        finishColumn.splice(newIndex, 0, movedCard);
        return {
          columns: {
            ...state.columns,
            [fromStatus]: startColumn,
            [toStatus]: finishColumn,
          },
        };
      }
    });
  },
}));
