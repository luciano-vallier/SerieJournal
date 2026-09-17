import { useState, useEffect } from 'react';
import { Container, Card, CardContent, Typography, Button, Box, Chip, Divider, IconButton, Tooltip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function SerieList() {
  const [series, setSeries] = useState([]);
  const navigate = useNavigate();

  // Função simples para converter AAAA-MM-DD para DD/MM/AAAA
  function formatarData(dataIso) {
    if (!dataIso) return '-';
    const partes = dataIso.split('-');
    if (partes.length !== 3) return dataIso;
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }

  function carregarSeries() {
    api.get('/series')
      .then((response) => setSeries(response.data))
      .catch((error) => console.error('Erro ao buscar séries:', error));
  }

  useEffect(() => {
    carregarSeries();
  }, []);

  function handleDelete(id) {
    if (window.confirm('Tem certeza que deseja excluir esta série?')) {
      api.delete(`/series/${id}`)
        .then(() => {
          alert('Série removida com sucesso!');
          carregarSeries();
        })
        .catch((error) => console.error('Erro ao deletar série:', error));
    }
  }

  return (
    <Container maxWidth="lg" sx={{ paddingY: 5 }}>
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
          <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 1.5 }}>
              <LiveTvIcon sx={{ fontSize: 32, color: '#C05A2B' }} />
              <Typography variant="h5" sx={{ color: '#2C1A14', fontWeight: 'bold' }}>
                Minhas Séries Cadastradas
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{ 
                backgroundColor: '#C05A2B', 
                fontWeight: 'bold',
                borderRadius: '10px',
                padding: '8px 20px',
                '&:hover': { backgroundColor: '#A04D23' } 
              }}
              onClick={() => navigate('/cadastrar')}
            >
              Nova Série
            </Button>
          </Box>

          {series.length === 0 ? (
            <Typography variant="body1" align="center" color="text.secondary" sx={{ paddingY: 4 }}>
              Nenhuma série cadastrada até o momento.
            </Typography>
          ) : (
            <Box 
              sx={{ 
                display: 'grid', 
                gridTemplateColumns: { 
                  xs: '1fr', 
                  sm: 'repeat(2, 1fr)', 
                  md: 'repeat(3, 1fr)' 
                }, 
                gap: 3 
              }}
            >
              {series.map((serie) => (
                <Card 
                  key={serie.id}
                  variant="outlined" 
                  sx={{ 
                    borderRadius: 8, 
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    borderColor: '#ecddd8',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justify: 'space-between'
                  }}
                >
                  <CardContent sx={{ padding: 2.5, flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1, marginBottom: 1.5 }}>
                      <Typography variant="h6" sx={{ color: '#2C1A14', fontWeight: 'bold', fontSize: '1.05rem', lineHeight: 1.3 }}>
                        {serie.title}
                      </Typography>
                      <Chip 
                        label={serie.category} 
                        size="small" 
                        sx={{ backgroundColor: '#F0E6DF', color: '#C05A2B', fontWeight: 'bold', fontSize: '0.75rem' }} 
                      />
                    </Box>

                    <Typography variant="body2" sx={{ color: '#C05A2B', fontWeight: '600', marginBottom: 1.5 }}>
                      📺 {serie.seasons} {serie.seasons === 1 ? 'Temporada' : 'Temporadas'}
                    </Typography>

                    <Divider sx={{ marginY: 1.5, borderColor: '#F5EFE8' }} />

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                        <strong style={{ color: '#2C1A14' }}>Diretor:</strong> {serie.director || '-'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                        <strong style={{ color: '#2C1A14' }}>Produtora:</strong> {serie.production || '-'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                        <strong style={{ color: '#2C1A14' }}>Lançamento:</strong> {formatarData(serie.releaseDate)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                        <strong style={{ color: '#2C1A14' }}>Assistido em:</strong> {formatarData(serie.watchedAt)}
                      </Typography>
                    </Box>
                  </CardContent>

                  <Box 
                    sx={{ 
                      display: 'flex', 
                      justifyContent: 'flex-end', 
                      alignItems: 'center', 
                      width: '100%',
                      boxSizing: 'border-box',
                      gap: 1, 
                      px: 2, 
                      py: 1, 
                      backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                      borderTop: '1px solid #EFE6DE',
                      marginTop: 'auto'
                    }}
                  >
                    <Tooltip title="Editar Série">
                      <IconButton size="small" sx={{ color: '#C05A2B', '&:hover': { backgroundColor: '#F0E6DF' } }} onClick={() => navigate(`/editar/${serie.id}`)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Excluir Série">
                      <IconButton size="small" color="error" sx={{ '&:hover': { backgroundColor: '#FDE8E8' } }} onClick={() => handleDelete(serie.id)}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Card>
              ))}
            </Box>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}