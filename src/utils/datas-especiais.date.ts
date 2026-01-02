import {
  IconCake,
  IconHeart,
  IconHeartHandshake,
  IconBellHeart,
  IconBuildingEstate,
  IconRainbow,
  type IconProps,
  type Icon,
  IconCircle
} from "@tabler/icons-react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";
type TablerIconType = ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;

export interface DatasEspeciaisItemType {
  value: string; 
    nome: string;  
    icon: TablerIconType;
    color: string
}

export const datas_especiais :DatasEspeciaisItemType[] = [
  { 
    value: "aniversario", 
    nome: "Aniversário", 
    icon: IconCake,
    color: "#1976d2"           // Azul padrão MUI
  },
  { 
    value: "aniversario_casamento", 
    nome: "Aniversário de Casamento", 
    icon: IconHeart,
    color: "#d81b60"           // Rosa forte
  },
  { 
    value: "aniversario_namoro", 
    nome: "Aniversário de Namoro", 
    icon: IconHeartHandshake,
    color: "#8e24aa"           // Roxo
  },
  { 
    value: "bodas", 
    nome: "Bodas", 
    icon: IconBellHeart,
    color: "#6a1b9a"           // Roxo escuro
  },
  // { 
  //   value: "dia_das_maes", 
  //   nome: "Dia das Mães", 
  //   icon: IconCalendarMonthFilled,
  //   color: "#e91e63"           // Rosa
  // },
  // { 
  //   value: "dia_dos_pais", 
  //   nome: "Dia dos Pais", 
  //   icon: IconCalendarMonthFilled,
  //   color: "#1565c0"           // Azul mais fechado
  // },
  // { 
  //   value: "dia_dos_namorados", 
  //   nome: "Dia dos Namorados", 
  //   icon: IconMoodHeart,
  //   color: "#ad1457"           // Vinho / pink escuro
  // },
  // { 
  //   value: "natal", 
  //   nome: "Natal", 
  //   icon: IconChristmasTree,
  //   color: "#2e7d32"           // Verde
  // },
  // { 
  //   value: "pascoa", 
  //   nome: "Páscoa", 
  //   icon: IconEggCracked,
  //   color: "#ff9800"           // Laranja
  // },
  { 
    value: "aniversario_empresa", 
    nome: "Aniversário da Empresa", 
    icon: IconBuildingEstate,
    color: "#424242"           // Cinza empresarial
  },
  { 
    value: "outro", 
    nome: "Outro", 
    icon: IconCircle,
    color: "#424242"           // Cinza empresarial
  }
];
