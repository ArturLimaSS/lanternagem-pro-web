import { Button, Stack } from '@mui/material';

const OutlinedSizeButton = () => (
  <Stack
    spacing={1}
    direction={{ xs: 'column', sm: 'row' }}
    alignItems="center"
    justifyContent="center"
  >
    <Button variant="outlined">Small</Button>
    <Button variant="outlined" size="medium">
      Medium
    </Button>
    <Button variant="outlined" size="large">
      Large
    </Button>
  </Stack>
);

export default OutlinedSizeButton;
