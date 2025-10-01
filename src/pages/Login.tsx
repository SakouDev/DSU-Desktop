import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { APIService } from '../API/APIService';
import { useNavigate } from 'react-router-dom';
import { VisibilityOff, Visibility } from '@mui/icons-material';
import { InputAdornment, IconButton } from '@mui/material';

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const theme = createTheme();

export default function Login({ setCookie }: { setCookie: Function }) {
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState(false);
  const navigate = useNavigate();

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    APIService.login({
      mail: data.get('mail'),
      password: data.get('password'),
    })
      .then((res) => {
        if (res) {
          toast.success(
            `Connecté en tant que ${res.data.data.lastName} ${res.data.data.firstName}.`
          );
          setCookie(
            'Access',
            {
              userId: res.data.data._id,
              mail: res.data.data.mail,
              lastName: res.data.data.lastName,
              firstName: res.data.data.firstName,
              admin: res.data.data.admin,
            },
            {
              path: '/',
              sameSite: 'strict',
              secure: false,
            }
          );
        }
        navigate('/home');
      })
      .catch((error) => {
        toast.error(
          error.response.data.message
            ? error.response.data.message
            : 'Aucune réponse du serveur veuillez le redémarrer.'
        );
        setError(true);
      });
  };

  // React.useEffect(() => {
  //   setCookie("Access", {
  //     userId: "res.data.data._id",
  //     mail: "res.data.data.mail",
  //     lastName: "res.data.data.lastName",
  //     firstName: "res.data.data.firstName",
  //     admin: "res.data.data.admin"
  //   });
  // },[])

  return (
    <ThemeProvider theme={theme}>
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
          <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Connexion
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{ mt: 1 }}
          >
            <TextField
              error={error}
              onChange={() => {
                setError(false);
              }}
              margin="normal"
              required
              fullWidth
              id="mail"
              label="Email"
              name="mail"
              autoComplete="mail"
              autoFocus
            />
            <TextField
              error={error}
              onChange={() => {
                setError(false);
              }}
              required
              id="password"
              name="password"
              label="Mot de passe"
              autoComplete="password"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Connexion
            </Button>
            <Button
              fullWidth
              onClick={() => {
                navigate('/forgottenpassword');
              }}
            >
              Mot de passe oublié
            </Button>
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
}
