import { useState, useEffect } from 'react';
import { Container, Card, CardContent, Typography, TextField, Button, Box, Divider } from '@mui/material';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import EditNoteIcon from '@mui/icons-material/EditNote';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';

export default function SerieForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Estados dos campos do formulário
  const [title, setTitle] = useState('');
  const [seasons, setSeasons] = useState('');
  const [category, setCategory] = useState('');
  const [director, setDirector] = useState('');
  const [production, setProduction] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [watchedAt, setWatchedAt] = useState('');

  // GET com :id na URL para carregar os dados
  useEffect(() => {
    if (id) {
      api.get(`/series/${id}`)
        .then((response) => {
          const serie = response.data;
          setTitle(serie.title || '');
          setSeasons(serie.seasons || '');
          setCategory(serie.category || '');
          setDirector(serie.director || '');
          setProduction(serie.production || '');
          setReleaseDate(serie.releaseDate || '');
          setWatchedAt(serie.watchedAt || '');
        })
        .catch((error) => {
          console.error('Erro ao buscar série:', error);
          alert('Erro ao carregar os dados da série.');
        });
    }
  }, [id]);

  function limparCampos() {
    setTitle('');
    setSeasons('');
    setCategory('');
    setDirector('');
    setProduction('');
    setReleaseDate('');
    setWatchedAt('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Junta os dados do formulário
    const dadosSerie = {
      title,
      seasons: Number(seasons),
      category,
      director,
      production,
      releaseDate,
      watchedAt
    };

    if (id) {
      // Para editar, a API exige o ID dentro do objeto
      const serieEditada = {
        id: Number(id),
        ...dadosSerie
      };

      api.put('/series', serieEditada)
        .then(() => {
          alert('Série atualizada com sucesso!');
          navigate('/listar');
        })
        .catch((error) => {
          console.error('Erro ao atualizar série:', error);
          alert('Não foi possível atualizar a série.');
        });
    } else {
      // Cadastro de nova série
      api.post('/series', dadosSerie)
        .then(() => {
          alert('Série cadastrada com sucesso!');
          navigate('/listar');
        })
        .catch((error) => {
          console.error('Erro ao cadastrar série:', error);
          alert('Não foi possível cadastrar a série.');
        });
    }
  }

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
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.5,
                marginBottom: 2
              }}
            >
              {id ? (
                <EditNoteIcon sx={{ fontSize: 34, color: '#C05A2B' }} />
              ) : (
                <LiveTvIcon sx={{ fontSize: 34, color: '#C05A2B' }} />
              )}

              <Typography
                variant="h5"
                sx={{
                  color: '#2C1A14',
                  fontWeight: 'bold'
                }}
              >
                {id ? 'Editar Série' : 'Cadastrar Nova Série'}
              </Typography>
            </Box>

            <Divider
              sx={{
                marginBottom: 3,
                backgroundColor: '#EFE6DE'
              }}
            />

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#C05A2B'
                },
                '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#C05A2B'
                }
              }}
            >
              <TextField
                fullWidth
                size="small"
                label="Título da Série"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  gap: 2
                }}
              >
                <TextField
                  fullWidth
                  size="small"
                  type="number"
                  label="Temporadas"
                  value={seasons}
                  onChange={(e) => setSeasons(e.target.value)}
                  required
                />

                <TextField
                  fullWidth
                  size="small"
                  label="Categoria / Gênero"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  gap: 2
                }}
              >
                <TextField
                  fullWidth
                  size="small"
                  label="Diretor"
                  value={director}
                  onChange={(e) => setDirector(e.target.value)}
                  required
                />

                <TextField
                  fullWidth
                  size="small"
                  label="Produtora"
                  value={production}
                  onChange={(e) => setProduction(e.target.value)}
                  required
                />
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  gap: 2
                }}
              >
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  label="Data de Lançamento"
                  slotProps={{
                    inputLabel: {
                      shrink: true
                    }
                  }}
                  value={releaseDate}
                  onChange={(e) => setReleaseDate(e.target.value)}
                  required
                />

                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  label="Data que Assistiu"
                  slotProps={{
                    inputLabel: {
                      shrink: true
                    }
                  }}
                  value={watchedAt}
                  onChange={(e) => setWatchedAt(e.target.value)}
                  required
                />
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  gap: 2,
                  marginTop: 1.5
                }}
              >
                <Button
                  type="button"
                  variant="outlined"
                  sx={{
                    color: '#2C1A14',
                    borderColor: '#2C1A14',
                    borderRadius: '10px',
                    padding: '6px 20px',
                    '&:hover': {
                      borderColor: '#000',
                      backgroundColor: '#F5EFE8'
                    }
                  }}
                  onClick={limparCampos}
                >
                  LIMPAR
                </Button>

                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    backgroundColor: '#C05A2B',
                    fontWeight: 'bold',
                    borderRadius: '10px',
                    padding: '6px 24px',
                    '&:hover': {
                      backgroundColor: '#A04D23'
                    }
                  }}
                >
                  {id ? 'SALVAR ALTERAÇÕES' : 'SALVAR'}
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}