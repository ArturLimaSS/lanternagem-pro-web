import { uniqueId } from 'lodash';

interface MenuitemsType {
  [x: string]: any;
  id?: string;
  navlabel?: boolean;
  subheader?: string;
  title?: string;
  icon?: any;
  href?: string;
  children?: MenuitemsType[];
  chip?: string;
  chipColor?: string;
  variant?: string;
  external?: boolean;
}
import {
  IconClipboardText,
  IconUsersGroup,
  IconCalendar,
  IconChartFunnel,
  IconAperture,
} from '@tabler/icons-react';

const Menuitems: MenuitemsType[] = [
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconAperture,
    href: '/dashboard',
  },
  {
    id: uniqueId(),
    title: 'Clientes',
    icon: IconUsersGroup,
    href: '/clientes',
  },
  {
    id: uniqueId(),
    title: 'Orçamento',
    icon: IconClipboardText,
    href: '/orcamento/cadastrar',
  },
  {
    id: uniqueId(),
    title: 'Pipeline',
    icon: IconChartFunnel,
    href: '/pipeline',
  },

  {
    id: uniqueId(),
    title: 'Calendário',
    icon: IconCalendar,
    href: '/calendario',
  },
];

export default Menuitems;
