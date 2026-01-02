import React from 'react';
import {
  Grid,
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  useTheme,
  CardActionArea,
} from '@mui/material';
import PageContainer from '../../components/container/PageContainer';
import Chart from 'react-apexcharts';
import { IconCar, IconClipboardText, IconUsers, IconChartFunnel } from '@tabler/icons-react';
import { useNavigate } from 'react-router';
import { useOrcamentoContext } from 'src/context/orcamento/orcamento.context';

const Dashboard = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  // Chart Data
  const options: any = {
    chart: {
      type: 'bar',
      height: 350,
      toolbar: { show: false },
    },
    colors: [theme.palette.primary.main, theme.palette.secondary.main],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        borderRadius: 4,
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ['transparent'] },
    xaxis: {
      categories: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set'],
    },
    yaxis: { title: { text: 'Serviços (R$)' } },
    fill: { opacity: 1 },
    tooltip: {
      y: {
        formatter: function (val: any) {
          return 'R$ ' + val + ' mil';
        },
      },
    },
  };

  const series = [
    {
      name: 'Faturamento',
      data: [44, 55, 57, 56, 61, 58, 63, 60, 66],
    },
    {
      name: 'Custo',
      data: [35, 41, 36, 26, 45, 48, 52, 53, 41],
    },
  ];

  const { onCadastraOrcamento } = useOrcamentoContext();

  const shortcuts = [
    {
      title: 'Novo Orçamento',
      icon: <IconClipboardText width={40} height={40} />,
      color: '#1e88e5',
      onClick: () => onCadastraOrcamento({}),
    },
    {
      title: 'Pipeline',
      icon: <IconChartFunnel width={40} height={40} />,
      color: '#5e35b1',
      onClick: () => navigate('/pipeline'),
    },
    {
      title: 'Clientes',
      icon: <IconUsers width={40} height={40} />,
      color: '#d81b60',
      onClick: () => navigate('/clientes'),
    },
    {
      title: 'Veículos',
      icon: <IconCar width={40} height={40} />,
      color: '#00897b',
      onClick: () => navigate('/veiculos'),
    },
  ];

  return (
    <PageContainer title="Dashboard" description="Painel de Controle">
      <Box>
        {/* Greeting Section */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="h3" sx={{ fontWeight: 'bold' }} gutterBottom>
            Olá, Bem-vindo de volta!
          </Typography>
        </Box>

        {/* Shortcuts Section */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {shortcuts.map((item, index) => (
            <Grid
              size={{
                xs: 12,
                sm: 6,
                md: 3,
              }}
              key={index}
            >
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  '&:hover': { transform: 'translateY(-5px)', boxShadow: 3 },
                  textAlign: 'center',
                }}
              >
                <CardActionArea
                  sx={{
                    py: 2,
                  }}
                  onClick={item.onClick}
                >
                  <CardContent>
                    <Box
                      sx={{
                        color: item.color,
                        bgcolor: item.color + '20',
                        borderRadius: '50%',
                        width: 70,
                        height: 70,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 2,
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Typography variant="h6" fontWeight="bold">
                      {item.title}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Stats & Charts */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <Card>
              <CardContent>
                <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
                  Desempenho no Ano
                </Typography>
                <Chart options={options} series={series} type="bar" height={350} />
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
                  Resumo Rápido
                </Typography>

                <Box sx={{ mb: 4 }}>
                  <Typography variant="h3" color="primary" fontWeight="bold">
                    12
                  </Typography>
                  <Typography variant="subtitle1" color="textSecondary">
                    Veículos na Oficina
                  </Typography>
                </Box>
                <Box sx={{ mb: 4 }}>
                  <Typography variant="h3" color="warning.main" fontWeight="bold">
                    5
                  </Typography>
                  <Typography variant="subtitle1" color="textSecondary">
                    Orçamentos Pendentes
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="h3" color="success.main" fontWeight="bold">
                    R$ 45k
                  </Typography>
                  <Typography variant="subtitle1" color="textSecondary">
                    Faturamento Mês
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
};

export default Dashboard;
