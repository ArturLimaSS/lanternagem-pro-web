import { Button, Dialog, DialogContent } from '@mui/material';
import { useState } from 'react';
import { OrcamentoForm } from './orcamento.form';

export const AtualizarOrcamento = ({ orcamento }: any) => {
  const [orcamentoData, setOrcamentoData] = useState(orcamento);
  const [open, setOpen] = useState(false);

  const onOpen = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button onClick={onOpen}>Atualizar orcamento</Button>
      <Dialog open={open} onClose={onClose}>
        <DialogContent>
          <OrcamentoForm orcamento={orcamentoData} setOrcamentoData={setOrcamentoData} />
        </DialogContent>
      </Dialog>
    </>
  );
};
