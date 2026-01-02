import { useMediaQuery, Box, Drawer, useTheme, IconButton, Divider } from '@mui/material';
import SidebarItems from './SidebarItems';
import Logo from '../../shared/logo/Logo';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import config from 'src/context/config';
import { CustomizerContext } from 'src/context/CustomizerContext';
import { useContext } from 'react';
import { IconMenu2 } from '@tabler/icons-react';

const Sidebar = () => {
  const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up('lg'));
  const {
    isCollapse,
    isSidebarHover,
    setIsSidebarHover,
    setIsCollapse,
    isMobileSidebar,
    setIsMobileSidebar,
  } = useContext(CustomizerContext);

  const MiniSidebarWidth = config.miniSidebarWidth;
  const SidebarWidth = config.sidebarWidth;

  const theme = useTheme();
  const toggleWidth =
    isCollapse == 'mini-sidebar' && !isSidebarHover ? MiniSidebarWidth : SidebarWidth;

  // const onHoverEnter = () => {
  //   if (isCollapse == 'mini-sidebar') {
  //     setIsSidebarHover(true);
  //   }
  // };

  // const onHoverLeave = () => {
  //   setIsSidebarHover(false);
  // };

  if (lgUp) {
    return (
      <Box
        sx={{
          borderRadius: 0,
          width: toggleWidth,
          flexShrink: 0,
          position: 'absolute',
        }}
      >
        <Drawer
          anchor="left"
          open
          elevation={2}
          // onMouseEnter={onHoverEnter}
          // onMouseLeave={onHoverLeave}
          variant="permanent"
          slotProps={{
            paper: {
              sx: {
                borderRadius: 0,
                transition: theme.transitions.create('width', {
                  duration: theme.transitions.duration.shortest,
                }),
                width: toggleWidth,
                boxSizing: 'border-box',
                position: 'fixed',
                top: config.topbarHeight + 2,
                height: `calc(100% - ${config.topbarHeight}px)`,
              },
            },
          }}
        >
          <Box sx={{ height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <IconButton
                color="inherit"
                aria-label="menu"
                onClick={() => {
                  // Toggle sidebar on both mobile and desktop based on screen size
                  if (lgUp) {
                    // For large screens, toggle between full-sidebar and mini-sidebar
                    isCollapse === 'full-sidebar'
                      ? setIsCollapse('mini-sidebar')
                      : setIsCollapse('full-sidebar');
                  } else {
                    // For smaller screens, toggle mobile sidebar
                    setIsMobileSidebar(!isMobileSidebar);
                  }
                }}
              >
                <IconMenu2 size="20" />
              </IconButton>
            </Box>
            {/* <Divider /> */}
            <Scrollbar sx={{ height: 'calc(100% -85px)' }}>
              <SidebarItems />
            </Scrollbar>
            {/* <DropDownPefil /> */}
          </Box>
        </Drawer>
      </Box>
    );
  }

  return (
    <Drawer
      anchor="left"
      open={isMobileSidebar}
      onClose={() => setIsMobileSidebar(false)}
      variant="temporary"
      elevation={2}
      slotProps={{
        paper: {
          sx: {
            width: SidebarWidth,
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
            // backgroundColor:
            //   customizer.activeMode === 'dark'
            //     ? customizer.darkBackground900
            //     : customizer.activeSidebarBg,
            // color: customizer.activeSidebarBg === '#ffffff' ? '' : 'white',
            border: '0 !important',
            boxShadow: (theme) => theme.shadows[8],
          },
        },
      }}
    >
      {/* ------------------------------------------- */}
      {/* Logo */}
      {/* ------------------------------------------- */}
      <Box px={2}>
        <Logo />
      </Box>
      {/* ------------------------------------------- */}
      {/* Sidebar For Mobile */}
      {/* ------------------------------------------- */}
      <SidebarItems />
    </Drawer>
  );
};

export default Sidebar;
