import React from 'react';
import { ListaCliente } from '../../components/cliente/lista-cliente';
import PageContainer from 'src/components/container/PageContainer';

const ClientePage: React.FC = () => {
  return (
    <PageContainer title="Clientes" description="Gerenciamento de Clientes">
      <ListaCliente />
    </PageContainer>
  );
};

export default ClientePage;
