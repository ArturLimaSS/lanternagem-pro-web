export type StatusFinanceiro = 'Pendente' | 'Pago' | 'Faturado';
export type StatusOS =
  | 'Patio'
  | 'Orcamento'
  | 'Funilaria'
  | 'Pintura'
  | 'Montagem'
  | 'Qualidade'
  | 'Pronto';

export interface Cliente {
  id: string;
  nome: string;
  telefone: string;
  cpf_cnpj: string;
  email?: string;
}

export interface Veiculo {
  id: string;
  placa: string;
  modelo: string;
  marca: string;
  cor: string;
  ano: number;
  cliente_id: string;
  cliente?: Cliente;
  chassi?: string; // Para validação
  termo_responsabilidade_aceito?: boolean; // Proteção legal
}

export interface Avaria {
  id: string;
  parte: string; // ex: 'Capô', 'Porta Dianteira Esq'
  tipo: 'Risco' | 'Amassado' | 'Quebrado' | 'Faltante' | 'Mancha' | 'Outro';
  observacao?: string;
  posicao_x?: number; // Para marcação visual
  posicao_y?: number;
}

export interface Vistoria {
  id: string;
  veiculo_id: string;
  data_entrada: string;
  avarias: Avaria[];
  observacoes_gerais: string;
  nivel_combustivel: 'Reserva' | '1/4' | '1/2' | '3/4' | 'Cheio';
  km: number;
}

export interface Peca {
  id: string;
  nome: string;
  codigo?: string;
  valor_unitario: number;
  quantidade: number;
}

export interface MaoDeObra {
  id: string;
  descricao: string;
  horas_estimadas: number;
  valor_hora: number;
}

export interface OrdemServico {
  id: string;
  numero_os: string;
  veiculo_id: string;
  veiculo?: Veiculo;
  vistoria_id?: string;
  status: StatusOS;
  status_financeiro: StatusFinanceiro;
  pecas: Peca[];
  servicos: MaoDeObra[];
  total_pecas: number;
  total_servicos: number;
  total_geral: number;
  data_criacao: string;
  previsao_entrega?: string;
  flag_parado_peca: boolean; // Feature visual do Kanban
}

export interface KanbanColumn {
  id: StatusOS;
  titulo: string;
  ordens: OrdemServico[];
  cor?: string;
}
