import { Dialog, styled, useTheme } from '@mui/material';
import { useMediaQuery } from '@mui/system';
import { memo } from 'react';

const CustomDialog = styled(
  memo((props: any) => {
    const theme = useTheme();
    const isMd = useMediaQuery(theme.breakpoints.down('lg'));
    return (
      <Dialog
        {...props}
        // @ts-ignore
        maxWidth={true}
        fullWidth={true}
        fullScreen={isMd}
        slotProps={{
          paper: {
            sx: {
              borderRadius: isMd ? '0px' : '28px',
              minHeight: '98vh',
            },
          },
        }}
      />
    );
  }),
)(({}) => ({}));

export default CustomDialog;
