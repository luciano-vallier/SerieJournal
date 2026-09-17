import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import MovieIcon from '@mui/icons-material/Movie';
import { Link, useLocation } from 'react-router-dom';

// Componente da barra de navegacao
export default function NavBar() {
  const location = useLocation();

  // Lista de links do menu
  const navItems = [
    { label: 'Início', path: '/' },
    { label: 'Cadastrar', path: '/cadastrar' },
    { label: 'Minhas Séries', path: '/listar' },
    { label: 'Sobre', path: '/sobre' },
  ];

  return (
    <AppBar position="static" elevation={3} sx={{ backgroundColor: '#2C1A14', borderBottom: '1px solid rgba(232, 156, 121, 0.15)' }}>
      <Toolbar sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', width: '100%', margin: '0 auto', px: 2 }}>
        
        {/* Logo e nome do site */}
        <Box 
          component={Link} 
          to="/" 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1.2, 
            textDecoration: 'none',
            cursor: 'pointer'
          }}
        >
          <MovieIcon sx={{ color: '#E89C79', fontSize: 32 }} />

          <Typography 
            variant="h6" 
            sx={{ 
              color: '#FFF', 
              fontWeight: 800, 
              fontSize: '1.2rem', 
              letterSpacing: '0.5px' 
            }}
          >
            Diário de <span style={{ color: '#E89C79' }}>Séries</span>
          </Typography>
        </Box>

        {/* Botoes de navegacao */}
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 1 }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Button
                key={item.path}
                component={Link}
                to={item.path}
                sx={{
                  color: isActive ? '#FFF' : 'rgba(255, 255, 255, 0.82)',
                  fontWeight: 600,
                  textTransform: 'none',
                  padding: '6px 16px',
                  borderRadius: '8px',
                  backgroundColor: isActive ? '#C05A2B' : 'transparent',
                  transition: 'background-color 0.2s ease, color 0.2s ease',
                  '&:hover': {
                    backgroundColor: isActive ? '#A04D23' : 'rgba(192, 90, 43, 0.2)',
                    color: '#FFF',
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>

      </Toolbar>
    </AppBar>
  );
}