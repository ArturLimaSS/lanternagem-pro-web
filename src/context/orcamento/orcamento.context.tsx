import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { useContext, useState, createContext } from 'react';
import { OrcamentoForm } from 'src/components/orcamento/orcamento.form';

interface OrcamentoContextType {
  onCadastraOrcamento: (orcamento: any) => void;
}

const OrcamentoContext = createContext<OrcamentoContextType>({
  onCadastraOrcamento: () => {},
});

const orcamentoInitialData = {};

export const OrcamentoProvider = ({ children }: { children: React.ReactNode }) => {
  const [orcamentoData, setOrcamentoData] = useState(orcamentoInitialData);
  const [open, setOpen] = useState(false);

  const onCadastraOrcamento = (orcamento?: any) => {
    setOpen(true);
    setOrcamentoData(orcamento || orcamentoInitialData);
  };

  const onClose = () => {
    setOpen(false);
    setOrcamentoData(orcamentoInitialData);
  };

  return (
    <OrcamentoContext.Provider value={{ onCadastraOrcamento }}>
      {children}

      <Dialog open={open} onClose={onClose}>
        <DialogTitle>Novo Orçamento</DialogTitle>
        <DialogContent dividers>
          <OrcamentoForm orcamento={orcamentoData} setOrcamentoData={setOrcamentoData} />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancelar</Button>
          <Button variant="contained" onClick={onClose}>
            Salvar
          </Button>
        </DialogActions>
      </Dialog>
    </OrcamentoContext.Provider>
  );
};

export const useOrcamentoContext = () => {
  const context = useContext(OrcamentoContext);
  if (!context) {
    throw new Error('useOrcamentoContext must be used within a OrcamentoProvider');
  }

  return context;
};
