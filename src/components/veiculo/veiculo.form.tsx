import type { Dispatch, SetStateAction } from 'react';
import type { VeiculoType } from 'src/store/veiculo/veiculo.type';
import { Grid, FormControlLabel, Checkbox } from '@mui/material';
import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';
import CustomFormLabel from 'src/components/forms/theme-elements/CustomFormLabel';

interface Props {
  veiculo: VeiculoType;
  setVeiculo: Dispatch<SetStateAction<VeiculoType>>;
}

export const VeiculoForm = ({ veiculo, setVeiculo }: Props) => {
  const handleChange = (field: keyof VeiculoType, value: any) => {
    setVeiculo((prev) => ({ ...prev, [field]: value }));
  };

 
  return (
    <Grid container spacing={1}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <CustomFormLabel htmlFor="placa">Placa</CustomFormLabel>
        <CustomTextField
          id="placa"
          fullWidth
          value={veiculo.placa || ''}
          onChange={(e: any) => handleChange('placa', e.target.value.toUpperCase())}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <CustomFormLabel htmlFor="marca">Marca</CustomFormLabel>
        <CustomTextField
          id="marca"
          fullWidth
          value={veiculo.marca || ''}
          onChange={(e: any) => handleChange('marca', e.target.value)}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <CustomFormLabel htmlFor="modelo">Modelo</CustomFormLabel>
        <CustomTextField
          id="modelo"
          fullWidth
          value={veiculo.modelo || ''}
          onChange={(e: any) => handleChange('modelo', e.target.value)}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <CustomFormLabel htmlFor="cor">Cor</CustomFormLabel>
        <CustomTextField
          id="cor"
          fullWidth
          value={veiculo.cor || ''}
          onChange={(e: any) => handleChange('cor', e.target.value)}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <CustomFormLabel htmlFor="ano">Ano</CustomFormLabel>
        <CustomTextField
          id="ano"
          fullWidth
          type="number"
          value={veiculo.ano || ''}
          onChange={(e: any) => handleChange('ano', e.target.value)}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <CustomFormLabel htmlFor="chassi">Chassi</CustomFormLabel>
        <CustomTextField
          id="chassi"
          fullWidth
          value={veiculo.chassi || ''}
          onChange={(e: any) => handleChange('chassi', e.target.value)}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={!!veiculo.termo_responsabilidade_aceito}
              onChange={(e) => handleChange('termo_responsabilidade_aceito', e.target.checked)}
            />
          }
          label="Termo de Responsabilidade Aceito"
        />
      </Grid>
    </Grid>
  );
};
