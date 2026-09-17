import { Card, CardContent, Typography, Container, Box } from '@mui/material';
import MovieIcon from '@mui/icons-material/Movie';

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 120px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingY: 4
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            borderRadius: 5,
            padding: 3,
            textAlign: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.45)',
            borderTop: '6px solid #C05A2B',
            borderBottom: '6px solid #C05A2B'
          }}
        >
          <CardContent>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: 1.5
              }}
            >
              <MovieIcon sx={{ fontSize: 48, color: '#C05A2B' }} />
            </Box>

            <Typography
              variant="h5"
              sx={{
                color: '#C05A2B',
                fontWeight: 'bold',
                marginBottom: 1.5
              }}
            >
              Bem-vindo ao Diário de Séries!
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ lineHeight: 1.6 }}
            >
              Projeto CRUD para organizar, acompanhar e gerenciar o seu
              catálogo de séries assistidas de forma simples e intuitiva.
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}