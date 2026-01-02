import {
  Autocomplete,
  Button,
  Grid,
  TextField,
  Typography,
  MenuItem,
  InputAdornment,
} from '@mui/material';
import { type Dispatch, type SetStateAction, useEffect } from 'react';
import type { OrcamentoType } from 'src/store/orcamento/orcamento.type';
import { useCliente } from 'src/store/cliente/cliente.store';
import { useVeiculoStore } from 'src/store/veiculo/veiculo.store';
import CustomFormLabel from '../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../forms/theme-elements/CustomTextField';
import CustomSelect from '../forms/theme-elements/CustomSelect';
import { useVeiculoContext } from 'src/context/veiculo/veiculo.context';
import { useClienteContext } from 'src/context/cliente/cliente.context';
import { formatarMoeda, limpaMascaraMoeda } from 'src/utils/masks';

interface Props {
  orcamento: OrcamentoType;
  setOrcamentoData: Dispatch<SetStateAction<any>>;
}

export const OrcamentoForm = ({ orcamento, setOrcamentoData }: Props) => {
  const { lista_cliente, listarCliente } = useCliente();
  const { lista_veiculo, listarVeiculo } = useVeiculoStore();

  useEffect(() => {
    listarCliente();
    listarVeiculo();
  }, []);

  const handleChange = (field: string, value: string | number) => {
    setOrcamentoData((prev: any) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleChangeCliente = (_: any, newValue: any) => {
    setOrcamentoData((prev: any) => ({
      ...prev,
      cliente: newValue,
      cliente_id: newValue?.id,
    }));
  };

  const handleChangeVeiculo = (_: any, newValue: any) => {
    setOrcamentoData((prev: any) => ({
      ...prev,
      veiculo: newValue,
      veiculo_id: newValue?.id,
    }));
  };

  // Termo de responsabilidade dinâmico (opcional, mantido como referência)
  // const termoTexto = ...

  const { onCadastraVeiculo } = useVeiculoContext();
  const { onCadastraCliente } = useClienteContext();

  return (
    <Grid container spacing={3}>
      {/* Cliente Autocomplete */}
      <Grid size={{ xs: 12, sm: 6 }}>
        <CustomFormLabel htmlFor="cliente-autocomplete">Cliente</CustomFormLabel>
        <Autocomplete
          id="cliente-autocomplete"
          options={lista_cliente}
          getOptionLabel={(option) => option.nome || ''}
          value={orcamento.cliente || null}
          onChange={handleChangeCliente}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          noOptionsText={
            <Button fullWidth variant="text" color="primary" onClick={() => onCadastraCliente()}>
              Cadastrar Cliente
            </Button>
          }
          renderInput={(params) => (
            <TextField {...params} placeholder="Selecione o Cliente" fullWidth />
          )}
        />
      </Grid>

      {/* Veiculo Autocomplete */}
      <Grid size={{ xs: 12, sm: 6 }}>
        <CustomFormLabel htmlFor="veiculo-autocomplete">Veículo</CustomFormLabel>
        <Autocomplete
          id="veiculo-autocomplete"
          disabled={!orcamento.cliente}
          options={lista_veiculo}
          getOptionLabel={(option) =>
            option.placa ? `${option.placa} - ${option.modelo}` : option.modelo || ''
          }
          value={orcamento.veiculo || null}
          onChange={handleChangeVeiculo}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          noOptionsText={
            <Button color="primary" onClick={() => onCadastraVeiculo(orcamento.cliente)}>
              Cadastrar Veículo
            </Button>
          }
          renderInput={(params) => (
            <TextField {...params} placeholder="Selecione o Veículo" fullWidth />
          )}
        />
      </Grid>

      {/* Data */}
      <Grid size={{ xs: 12, sm: 6 }}>
        <CustomFormLabel htmlFor="data">Data</CustomFormLabel>
        <CustomTextField
          id="data"
          type="date"
          name="data"
          value={orcamento.data || ''}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            handleChange('data', e.target.value)
          }
          fullWidth
        />
      </Grid>

      {/* Status */}
      <Grid size={{ xs: 12, sm: 6 }}>
        <CustomFormLabel htmlFor="status">Status</CustomFormLabel>
        <CustomSelect
          id="status"
          name="status"
          value={orcamento.status || 'Pendente'}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            handleChange('status', e.target.value)
          }
          fullWidth
          displayEmpty
        >
          <MenuItem value="pendente">Pendente</MenuItem>
          <MenuItem value="aprovado">Aprovado</MenuItem>
        </CustomSelect>
      </Grid>

      {/* Valor Total */}
      <Grid size={{ xs: 12 }}>
        <CustomFormLabel htmlFor="valor">Valor Total</CustomFormLabel>
        <CustomTextField
          id="valor"
          name="valor"
          value={formatarMoeda(orcamento.valor)}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            handleChange('valor', limpaMascaraMoeda(e.target.value))
          }
          fullWidth
        />
      </Grid>

      {/* Exibição do Termo (Opcionall, caso queira mostrar) */}
      {orcamento.cliente && orcamento.veiculo && (
        <Grid size={12}>
          <Typography variant="body2" color="textSecondary" sx={{ mt: 1, fontStyle: 'italic' }}>
            Selecionados: {orcamento.cliente.nome} | {orcamento.veiculo.placa}
          </Typography>
        </Grid>
      )}
    </Grid>
  );
};
