import { Container, CssBaseline, Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';

export default function NotFound() {
  const navigate = useNavigate();
  const [cookies, setCookie, removeCookie] = useCookies(['Access']);
  const isLogged = !!cookies.Access

  useEffect(() => {
    console.log(window.location.pathname);
  }, []);

  return (
    <Container
      sx={{
        marginTop: 20,
        height: '50vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '20px',
        backgroundColor: 'white',
      }}
      component="main"
      maxWidth="md"
    >
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography variant="h2">404 Page non trouvée</Typography>
        <p>{window.location.href.toString()}</p>
        <p style={{ marginTop: '20px', color: 'red' }}>
          isLogged: {isLogged.toString()} <br />
          cookies: {JSON.stringify(cookies)} <br />
        </p>
        <br />
        <Button variant="contained" onClick={() => navigate('/')}>
          Retour
        </Button>
      </Box>
    </Container>
  );
}
