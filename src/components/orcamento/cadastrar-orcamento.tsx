import { Button } from '@mui/material';
import { useOrcamentoContext } from 'src/context/orcamento/orcamento.context';

export const CadastrarOrcamento = () => {
  const { onCadastraOrcamento } = useOrcamentoContext();
  return (
    <>
      <Button onClick={onCadastraOrcamento}>Cadastrar novo orcamento</Button>
    </>
  );
};