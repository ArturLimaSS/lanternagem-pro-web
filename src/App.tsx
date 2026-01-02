import { useContext } from 'react';
import { CustomizerContext } from 'src/context/CustomizerContext';
import { OrcamentoProvider } from 'src/context/orcamento/orcamento.context';
import { ThemeSettings } from './theme/Theme';
import RTL from './layouts/full/shared/customizer/RTL';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { RouterProvider } from 'react-router';
import router from './routes/Router';
import { ClienteProvider } from './context/cliente/cliente.context';
import { VeiculoProvider } from './context/veiculo/veiculo.context';

function App() {
  const theme = ThemeSettings();
  const { activeDir } = useContext(CustomizerContext);

  return (
    <ThemeProvider theme={theme}>
      <RTL direction={activeDir}>
        <ClienteProvider>
          <VeiculoProvider>
            <OrcamentoProvider>
              <CssBaseline />
              <RouterProvider router={router} />
            </OrcamentoProvider>
          </VeiculoProvider>
        </ClienteProvider>
      </RTL>
    </ThemeProvider>
  );
}

export default App;
