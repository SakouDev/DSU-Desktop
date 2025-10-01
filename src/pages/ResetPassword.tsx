import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { APIService } from '../API/APIService';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useState } from 'react';
import { Grid, IconButton, InputAdornment } from '@mui/material';
import { VisibilityOff, Visibility } from '@mui/icons-material';

const theme = createTheme();

export default function ResetPassword() {

  const initialState = {
    code: '',
    password: '',
    passwordConfirm: ''
  }

  const navigate = useNavigate()
  const { state } = useLocation()
  const [error, setError] = useState(false)

  const [data, setData] = useState(initialState)
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleClickShowConfirmPassword = () => setShowConfirmPassword((show) => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const HandleChange = (event) => {
    const { name, value } = event.target
    setData({ ...data, [name]: value })
    setError(false)
  }


  console.log(state)
  console.log("hre", state.mail)

  const handleSubmit = (event) => {
    event.preventDefault();

    if(data.password != data.passwordConfirm){
      return toast.error("Les mots de passe ne correspondent pas.")
    }

    const DataSend = {
      mail: state.mail,
      token: data.code,
      newPassword: data.password,
      passwordConfirmation: data.passwordConfirm
    }


    APIService.post('auth/reset', DataSend)
      .then((res) => {
        console.log(res)
        toast.success(`${res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer."}`)
        navigate('/')
      })
      .catch((error) => {
        toast.error(`${error.response.data ? error.response.data : "Aucune réponse du serveur veuillez le redémarrer."}`)
      })

  }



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
          backgroundColor: 'white'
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
            <EmojiObjectsIcon />
          </Avatar>
          <Typography component="h1" variant="h6">
            Veuillez entrer le code reçu par mail.
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <Grid container spacing={2}>

              <Grid item xs={12}>
                <TextField
                  value={data.code}
                  error={error}
                  onChange={HandleChange}
                  margin="normal"
                  required
                  fullWidth
                  id="code"
                  label="Code"
                  name="code"
                  autoFocus
                />

              </Grid>
              <Grid item xs={6}>
                <TextField
                  error={error}
                  required
                  id="password"
                  name="password"
                  label="Mot de passe"
                  type={showPassword ? 'text' : 'password'}
                  fullWidth
                  value={data.password}
                  onChange={HandleChange}
                  InputProps={{
                    endAdornment: <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>,
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  error={error}
                  required
                  id="password"
                  name="passwordConfirm"
                  label="Confirmation"
                  type={showConfirmPassword ? 'text' : 'password'}
                  fullWidth
                  value={data.passwordConfirm}
                  onChange={HandleChange}
                  InputProps={{
                    endAdornment: <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowConfirmPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>,
                  }}
                />
              </Grid>

            </Grid>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Envoyer
            </Button>
            <Button
              fullWidth
              onClick={() => {
                navigate(-1)
              }}
            >
              Retour
            </Button>
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
}