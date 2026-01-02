import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { createContext, useContext, useState } from 'react';
import { VeiculoForm } from 'src/components/veiculo/veiculo.form';
import type { ClienteType } from 'src/store/cliente/cliente.type';
import type { VeiculoType } from 'src/store/veiculo/veiculo.type';

interface VeiculoContextType {
  onCadastraVeiculo: (cliente: ClienteType) => void;
}
const VeiculoContext = createContext<VeiculoContextType>({
  onCadastraVeiculo: () => {},
});
const veiculoInitialData: VeiculoType = {
  placa: '',
  modelo: '',
  marca: '',
  cor: '',
  ano: '',
  cliente_id: '',
  cliente: '',
  chassi: '',
  termo_responsabilidade_aceito: false,
};

export const VeiculoProvider = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [veiculoData, setVeiculoData] = useState<VeiculoType>(veiculoInitialData);
  const onCadastraVeiculo = (cliente: ClienteType) => {
    setOpen(true);
    setVeiculoData((prev) => ({ ...prev, cliente_id: cliente.id }));
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <VeiculoContext.Provider value={{ onCadastraVeiculo }}>
      <Dialog open={open} onClose={onClose}>
        <DialogTitle>Cadastrar veiculo</DialogTitle>
        <DialogContent dividers>
          <VeiculoForm veiculo={veiculoData} setVeiculo={setVeiculoData} />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancelar</Button>
          <Button onClick={onClose} variant="contained">
            Salvar
          </Button>
        </DialogActions>
      </Dialog>

      {children}
    </VeiculoContext.Provider>
  );
};

export const useVeiculoContext = () => {
  const context = useContext(VeiculoContext);
  if (!context) {
    throw new Error('useVeiculoContext must be used within a VeiculoProvider');
  }

  return context;
};
