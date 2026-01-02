import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
} from '@mui/material';
import { Avaria } from '../../types/types';

interface VistoriaVisualProps {
  avarias: Avaria[];
  onAddAvaria: (avaria: Avaria) => void;
  onRemoveAvaria: (id: string) => void;
}

const CarMapSVG = ({ onPartClick }: { onPartClick: (part: string) => void }) => {
  // A simple stylized car view (Top-down)
  // Using simple rectangles/paths for MVP
  return (
    <svg
      viewBox="0 0 300 500"
      style={{ width: '100%', height: 'auto', maxHeight: '500px', cursor: 'crosshair' }}
    >
      {/* Chassis/Body */}
      <rect
        x="50"
        y="50"
        width="200"
        height="400"
        rx="20"
        fill="#e0e0e0"
        stroke="#333"
        strokeWidth="2"
      />

      {/* Front Area (Capô) */}
      <path
        d="M 60 60 L 240 60 L 240 150 L 60 150 Z"
        fill="#fff"
        stroke="#999"
        onClick={() => onPartClick('Capô')}
        style={{ fill: 'transparent', transition: '0.2s' }}
        onMouseEnter={(e) => (e.currentTarget.style.fill = 'rgba(255, 0, 0, 0.2)')}
        onMouseLeave={(e) => (e.currentTarget.style.fill = 'transparent')}
      />

      {/* Roof (Teto) */}
      <path
        d="M 60 160 L 240 160 L 240 300 L 60 300 Z"
        fill="#fff"
        stroke="#999"
        onClick={() => onPartClick('Teto')}
        style={{ fill: 'transparent', transition: '0.2s' }}
        onMouseEnter={(e) => (e.currentTarget.style.fill = 'rgba(255, 0, 0, 0.2)')}
        onMouseLeave={(e) => (e.currentTarget.style.fill = 'transparent')}
      />

      {/* Trunk (Porta-malas) */}
      <path
        d="M 60 310 L 240 310 L 240 440 L 60 440 Z"
        fill="#fff"
        stroke="#999"
        onClick={() => onPartClick('Porta-malas')}
        style={{ fill: 'transparent', transition: '0.2s' }}
        onMouseEnter={(e) => (e.currentTarget.style.fill = 'rgba(255, 0, 0, 0.2)')}
        onMouseLeave={(e) => (e.currentTarget.style.fill = 'transparent')}
      />

      {/* Left Doors */}
      <rect
        x="20"
        y="160"
        width="30"
        height="140"
        fill="transparent"
        stroke="#999"
        onClick={() => onPartClick('Lateral Esquerda')}
        style={{ transition: '0.2s', cursor: 'pointer' }}
        onMouseEnter={(e) => (e.currentTarget.style.fill = 'rgba(255, 0, 0, 0.2)')}
        onMouseLeave={(e) => (e.currentTarget.style.fill = 'transparent')}
      />

      {/* Right Doors */}
      <rect
        x="250"
        y="160"
        width="30"
        height="140"
        fill="transparent"
        stroke="#999"
        onClick={() => onPartClick('Lateral Direita')}
        style={{ transition: '0.2s', cursor: 'pointer' }}
        onMouseEnter={(e) => (e.currentTarget.style.fill = 'rgba(255, 0, 0, 0.2)')}
        onMouseLeave={(e) => (e.currentTarget.style.fill = 'transparent')}
      />

      {/* Labels */}
      <text x="150" y="110" textAnchor="middle" fontSize="14" fill="#666" pointerEvents="none">
        Capô
      </text>
      <text x="150" y="230" textAnchor="middle" fontSize="14" fill="#666" pointerEvents="none">
        Teto
      </text>
      <text x="150" y="380" textAnchor="middle" fontSize="14" fill="#666" pointerEvents="none">
        Porta-malas
      </text>
    </svg>
  );
};

export const VistoriaVisual: React.FC<VistoriaVisualProps> = ({
  avarias,
  onAddAvaria,
  onRemoveAvaria,
}) => {
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [avariaTipo, setAvariaTipo] = useState<Avaria['tipo']>('Risco');
  const [observacao, setObservacao] = useState('');

  const handlePartClick = (part: string) => {
    setSelectedPart(part);
    setModalOpen(true);
  };

  const handleSave = () => {
    if (selectedPart) {
      onAddAvaria({
        id: Math.random().toString(36).substr(2, 9),
        parte: selectedPart,
        tipo: avariaTipo,
        observacao,
        // In a real app we'd get X/Y coords from the click event
      });
      handleClose();
    }
  };

  const handleClose = () => {
    setModalOpen(false);
    setSelectedPart(null);
    setObservacao('');
    setAvariaTipo('Risco');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
      <Paper
        elevation={3}
        sx={{
          p: 2,
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          backgroundColor: '#f9f9f9',
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 400 }}>
          <Typography variant="h6" gutterBottom align="center">
            Mapa do Veículo
          </Typography>
          <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 2 }}>
            Clique na área para adicionar uma avaria
          </Typography>
          <CarMapSVG onPartClick={handlePartClick} />
        </Box>
      </Paper>

      <Paper elevation={3} sx={{ p: 2, flex: 1 }}>
        <Typography variant="h6" gutterBottom>
          Avarias Registradas
        </Typography>
        {avarias.length === 0 && (
          <Typography color="text.secondary">Nenhuma avaria registrada.</Typography>
        )}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {avarias.map((avaria) => (
            <Chip
              key={avaria.id}
              label={`${avaria.parte}: ${avaria.tipo}`}
              onDelete={() => onRemoveAvaria(avaria.id)}
              color="error"
              variant="outlined"
            />
          ))}
        </Box>
      </Paper>

      <Dialog open={modalOpen} onClose={handleClose}>
        <DialogTitle>Registrar Avaria: {selectedPart}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 300 }}>
            <FormControl fullWidth>
              <InputLabel>Tipo de Avaria</InputLabel>
              <Select
                value={avariaTipo}
                label="Tipo de Avaria"
                onChange={(e) => setAvariaTipo(e.target.value as Avaria['tipo'])}
              >
                <MenuItem value="Risco">Risco</MenuItem>
                <MenuItem value="Amassado">Amassado</MenuItem>
                <MenuItem value="Quebrado">Quebrado</MenuItem>
                <MenuItem value="Faltante">Peça Faltante</MenuItem>
                <MenuItem value="Mancha">Mancha/Pintura</MenuItem>
                <MenuItem value="Outro">Outro</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Observação"
              multiline
              rows={2}
              value={observacao}
              onChange={(e) => setObservacao(e.target.value)}
              fullWidth
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained" color="error">
            Adicionar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
