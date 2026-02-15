import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom'


const Header = () => {
  return (
    
      <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ background:"black"}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Link to={'/'}><Button color="inherit">HOME</Button></Link>
        </Toolbar>
      </AppBar>
    </Box>
    
    
  )
}

export default Header