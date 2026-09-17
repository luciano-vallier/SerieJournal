import { Card, CardContent, Typography, Container, Box, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Info as InfoIcon, CheckCircle as CheckCircleIcon } from '@mui/icons-material';

// Pagina sobre o projeto
export default function Sobre() {
  return (
    <Box sx={{ minHeight: 'calc(100vh - 120px)', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingY: 4 }}>
      <Container maxWidth="sm">
        <Card 
          sx={{ 
            borderRadius: 5, 
            padding: 3, 
            backgroundColor: 'rgba(255, 255, 255, 0.9)', 
            backdropFilter: 'blur(8px)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.45)',
            borderTop: '6px solid #C05A2B',
            borderBottom: '6px solid #C05A2B'
          }}
        >
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 1.5, marginBottom: 2 }}>
              <InfoIcon sx={{ fontSize: 32, color: '#C05A2B' }} />
              <Typography variant="h5" sx={{ color: '#2C1A14', fontWeight: 'bold' }}>
                Sobre o Projeto
              </Typography>
            </Box>

            <Typography variant="body1" color="text.secondary" align="center" sx={{ marginBottom: 3 }}>
              Desenvolvido para a disciplina de <strong>Desenvolvimento de Sistemas Frontend (Fase 2)</strong>.
            </Typography>

            <List size="small" disablePadding>
              {[
                'Navegação entre páginas com React Router Dom',
                'Componentes estilizados com Material-UI (MUI)',
                'Integração completa com API REST via Axios (CRUD)',
                'Testes de componentes automatizados com Jest'
              ].map((item, index) => (
                <ListItem key={index} sx={{ paddingY: 0.8, paddingX: 0 }}>
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <CheckCircleIcon sx={{ color: '#C05A2B', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary={item} primaryTypographyProps={{ variant: 'body2', color: '#2C1A14' }} />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}