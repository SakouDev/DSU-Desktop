import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { APIService} from '../API/APIService';
import { useNavigate } from 'react-router-dom';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useState } from 'react';

const theme = createTheme();

export default function ForgottenPassword() {

  const navigate = useNavigate()
  const [error, setError] = useState(false)
  const [mail, setMail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault();

    const DataSend = {
      mail : mail
    }
    
    APIService.post('auth/forgot', DataSend)
    .then((res) => {
      console.log(res)
      navigate('/resetpassword', {state : {mail : mail} })
      toast.success(`${res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer."}`)
    })
    .catch((error) => {
      toast.error(`${error.response.data?error.response.data:"Aucune réponse du serveur veuillez le redémarrer."}`)
    })
    
  }



  return (
    <ThemeProvider theme={theme}>
      <Container 
        sx={{
          marginTop : 20,
          height:'50vh', 
          display:'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius:'20px',
          backgroundColor : 'white'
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
            Veuillez entrer votre email pour reçevoir votre code par mail.
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <TextField
                error={error}
                value={mail}
                onChange={(e) => {
                  setError(false)
                  setMail(e.target.value)
                }}
                margin="normal"
                required
                fullWidth
                id="mail"
                label={"Email"}
                name="mail"
                autoFocus
            />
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