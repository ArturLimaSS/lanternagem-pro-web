import React, { useState, type Dispatch, type SetStateAction } from 'react';
import {
  Grid,
  DialogContent,
  Tabs,
  Tab,
  Typography,
  Paper,
  FormControlLabel,
  Radio,
  IconButton,
  Button,
} from '@mui/material';
import type { ClienteType } from 'src/store/cliente/cliente.type';
import CustomFormLabel from '../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../forms/theme-elements/CustomTextField';
import { IconMapPin, IconPlus, IconTrash, IconUser } from '@tabler/icons-react';
import { Box } from '@mui/system';
import { apenasNumerosInteiros, cnpjMask, cpfMask } from 'src/utils/masks';
import type { ClienteContatoType } from 'src/store/cliente-contato/cliente-contato.type';
import type { ClienteEnderecoType } from 'src/store/cliente-endereco/cliente-endereco.type';
import { viaCep } from 'src/utils/viacep';

interface ClienteFormProps {
  cliente: ClienteType;
  setCliente: Dispatch<SetStateAction<ClienteType>>;
  clienteContato: ClienteContatoType[];
  setClienteContato: Dispatch<SetStateAction<ClienteContatoType[]>>;
  clienteEndereco: ClienteEnderecoType[];
  setClienteEndereco: Dispatch<SetStateAction<ClienteEnderecoType[]>>;
}

export const itemEnderecoVazio: ClienteEnderecoType = {
  cliente_id: '',
  titulo: '',
  cep: '',
  logradouro: '',
  bairro: '',
  cidade: '',
  uf: '',
  numero: '',
  complemento: '',
  principal: false,
};

export const clienteContatoInitialData: ClienteContatoType = {
  cliente_id: '',
  principal: false,
  email: '',
  telefone: '',
};

export const ClienteForm: React.FC<ClienteFormProps> = ({
  cliente,
  setCliente,
  clienteContato,
  setClienteContato,
  clienteEndereco,
  setClienteEndereco,
}) => {
  interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
  }

  const handleSetCliente = (field: string, value: any) => {
    setCliente((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddEndereco = () => {
    setClienteEndereco((prev) => [...prev, { ...itemEnderecoVazio }]);
  };

  const handleAddContato = () => {
    setClienteContato((prev) => [...prev, { ...clienteContatoInitialData }]);
  };

  const handleEditContato = (index: number, field: keyof ClienteContatoType, value: any) => {
    setClienteContato((prev) => {
      const clone = [...prev];
      if (field === 'principal') {
        return clone.map((item, i) => ({
          ...item,
          principal: i === index,
        }));
      }
      clone[index] = { ...clone[index], [field]: value };
      return clone;
    });
  };

  const handleRemoveContato = (index: number) => {
    setClienteContato((prev) => prev.filter((_, i) => i !== index));
  };

  const handleEditEndereco = (index: number, field: keyof ClienteEnderecoType, value: any) => {
    setClienteEndereco((prev) => {
      const clone = [...prev];
      if (field === 'principal') {
        // If setting as principal, unset others
        return clone.map((item, i) => ({
          ...item,
          principal: i === index,
        }));
      }
      clone[index] = { ...clone[index], [field]: value };
      return clone;
    });
  };

  const handleRemoveEndereco = (index: number) => {
    setClienteEndereco((prev) => prev.filter((_, i) => i !== index));
  };

  const [tabValue, setTabValue] = useState<number>(0);

  function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
      </div>
    );
  }

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleGetViaCep = async (index: number, cep: string) => {
    if (cep && cep.length >= 8) {
      const endereco = await viaCep(String(cep));
      setClienteEndereco((prev) => {
        const clone = [...prev];
        clone[index] = {
          ...clone[index],
          cep: cep,
          logradouro: endereco.rua,
          bairro: endereco.bairro,
          cidade: endereco.cidade,
          uf: endereco.uf,
        };
        return clone;
      });
    }
  };

  return (
    <>
      <DialogContent dividers sx={{ p: 0, m: 0, flex: 'none' }}>
        <Tabs value={tabValue} onChange={handleTabChange} variant="scrollable" scrollButtons="auto">
          <Tab icon={<IconUser size={20} />} iconPosition="start" label="Dados Pessoais" />
          <Tab icon={<IconMapPin size={20} />} iconPosition="start" label="Endereço" />
        </Tabs>
      </DialogContent>

      <DialogContent dividers>
        {/* ABA 0: DADOS PESSOAIS */}
        <CustomTabPanel value={tabValue} index={0}>
          <Grid container spacing={2}>
            <Grid size={12}>
              <Typography sx={{ fontSize: '1.125rem', fontWeight: '900' }}>
                Dados Pessoais
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={String(cliente.documento)?.length <= 11 ? 'CPF' : 'CNPJ'}
                value={
                  String(cliente.documento)?.length <= 11
                    ? cpfMask(String(cliente.documento))
                    : cnpjMask(String(cliente.documento)) || ''
                }
                onChange={(e: any) =>
                  handleSetCliente('documento', apenasNumerosInteiros(e.target.value))
                }
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 8 }}>
              <CustomTextField
                fullWidth
                label="Nome Completo"
                value={cliente.nome || ''}
                onChange={(e: any) => handleSetCliente('nome', e.target.value)}
              />
            </Grid>

            {clienteContato?.map((contato, index) => (
              <Grid size={12}>
                <Paper key={index} variant="outlined" sx={{ p: 2, position: 'relative' }}>
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 8,
                      right: 12,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <FormControlLabel
                      control={
                        <Radio
                          checked={Boolean(contato.principal)}
                          onChange={() => handleEditContato(index, 'principal', true)}
                        />
                      }
                      label="Principal"
                    />
                    {clienteContato.length > 1 && (
                      <IconButton color="error" onClick={() => handleRemoveContato(index)}>
                        <IconTrash size={20} />
                      </IconButton>
                    )}
                  </Box>
                  <Grid container spacing={2} mt={4}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <CustomTextField
                        fullWidth
                        label="Email"
                        type="email"
                        value={contato.email || ''}
                        onChange={(e: any) => handleEditContato(index, 'email', e.target.value)}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <CustomTextField
                        fullWidth
                        label="Telefone"
                        value={contato.telefone || ''}
                        onChange={(e: any) => handleEditContato(index, 'telefone', e.target.value)}
                      />
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button startIcon={<IconPlus />} variant="contained" onClick={handleAddContato}>
              Adicionar Contato
            </Button>
          </Box>
        </CustomTabPanel>

        {/* ABA 1: ENDEREÇO */}
        <CustomTabPanel value={tabValue} index={1}>
          <Grid container spacing={2}>
            <Grid size={12}>
              <Typography sx={{ fontSize: '1.125rem', fontWeight: '900' }}>Endereços</Typography>
            </Grid>
            <Grid size={12}>
              <Box sx={{ display: 'grid', gap: 1 }}>
                {clienteEndereco.map((item, index) => (
                  <Paper key={index} variant="outlined" sx={{ p: 2, position: 'relative' }}>
                    {/* Ações do topo (principal + remover) */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 12,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      <FormControlLabel
                        control={
                          <Radio
                            checked={Boolean(item.principal)}
                            onChange={() => handleEditEndereco(index, 'principal', true)}
                          />
                        }
                        label="Principal"
                      />

                      {clienteEndereco.length > 1 && (
                        <IconButton color="error" onClick={() => handleRemoveEndereco(index)}>
                          <IconTrash size={20} />
                        </IconButton>
                      )}
                    </Box>

                    {/* Conteúdo do card */}
                    <Grid container spacing={1} mt={2}>
                      <Grid
                        size={{
                          xs: 12,
                          sm: 12,
                        }}
                      >
                        <CustomFormLabel>Título do Endereço</CustomFormLabel>
                        <CustomTextField
                          fullWidth
                          placeHolder="Ex: Casa, Trabalho"
                          value={item.titulo || ''}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleEditEndereco(index, 'titulo', e.target.value)
                          }
                        />
                      </Grid>

                      <Grid
                        size={{
                          xs: 12,
                          sm: 4,
                        }}
                      >
                        <CustomFormLabel>CEP</CustomFormLabel>
                        <CustomTextField
                          fullWidth
                          placeHolder="00000-000"
                          value={item.cep || ''}
                          onBlur={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleGetViaCep(index, e.target.value)
                          }
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleEditEndereco(index, 'cep', e.target.value)
                          }
                        />
                      </Grid>

                      <Grid
                        size={{
                          xs: 12,
                          sm: 8,
                        }}
                      >
                        <CustomFormLabel>Endereço</CustomFormLabel>
                        <CustomTextField
                          fullWidth
                          placeHolder="Endereço"
                          value={item.logradouro || ''}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleEditEndereco(index, 'logradouro', e.target.value)
                          }
                        />
                      </Grid>

                      <Grid
                        size={{
                          xs: 12,
                          sm: 3,
                        }}
                      >
                        <CustomFormLabel>Número</CustomFormLabel>
                        <CustomTextField
                          fullWidth
                          placeHolder="Número"
                          value={item.numero || ''}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleEditEndereco(index, 'numero', e.target.value)
                          }
                        />
                      </Grid>

                      <Grid
                        size={{
                          xs: 12,
                          sm: 9,
                        }}
                      >
                        <CustomFormLabel>Complemento</CustomFormLabel>
                        <CustomTextField
                          fullWidth
                          placeHolder="Complemento"
                          value={item.complemento || ''}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleEditEndereco(index, 'complemento', e.target.value)
                          }
                        />
                      </Grid>

                      <Grid
                        size={{
                          xs: 12,
                          sm: 4,
                        }}
                      >
                        <CustomFormLabel>Bairro</CustomFormLabel>
                        <CustomTextField
                          fullWidth
                          placeHolder="Bairro"
                          value={item.bairro || ''}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleEditEndereco(index, 'bairro', e.target.value)
                          }
                        />
                      </Grid>

                      <Grid
                        size={{
                          xs: 12,
                          sm: 6,
                        }}
                      >
                        <CustomFormLabel>Cidade</CustomFormLabel>
                        <CustomTextField
                          fullWidth
                          placeHolder="Cidade"
                          value={item.cidade || ''}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleEditEndereco(index, 'cidade', e.target.value)
                          }
                        />
                      </Grid>

                      <Grid
                        size={{
                          xs: 12,
                          sm: 2,
                        }}
                      >
                        <CustomFormLabel>UF</CustomFormLabel>
                        <CustomTextField
                          fullWidth
                          placeHolder="UF"
                          value={item.uf || ''}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleEditEndereco(index, 'uf', e.target.value)
                          }
                        />
                      </Grid>
                    </Grid>
                  </Paper>
                ))}

                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button startIcon={<IconPlus />} variant="contained" onClick={handleAddEndereco}>
                    Adicionar Endereço
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </CustomTabPanel>
      </DialogContent>
    </>
  );
};
