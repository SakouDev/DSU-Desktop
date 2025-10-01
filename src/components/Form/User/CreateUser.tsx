import { Card, CardContent, Grid, TextField, Button, InputAdornment, IconButton } from '@mui/material'
import { APIService } from 'API/APIService';
import React, { useState } from 'react'
import './User.css'
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function CreateUser({CallDatabase}) {

    const initialState = {
        firstName : '',
        lastName : '',
        email : '',
        password : '', 
        passwordConfirm : ''
    }

    const [data, setData] = useState(initialState)

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [wrongPassword, setWrongPassword] = useState(false)

    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleClickShowConfirmPassword = () => setShowConfirmPassword((show) => !show);
  
    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
    };

    const HandleSubmit = (e : any) => {
        e.preventDefault();

        if(e.target.password.value != e.target.passwordConfirm.value){
            return setWrongPassword(true)
        }

        const data = {
            firstName : e.target.firstName.value,
            lastName : e.target.lastName.value,
            mail : e.target.email.value,
            password : e.target.password.value,
        }

        APIService.post('/users', data)
        .then((res) => {
            toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            CallDatabase()
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }

    const HandleChange = (event) => {
        const { name, value } = event.target
        setData({ ...data, [name]: value })
    }

  return (
    <>
        <Card>
            <CardContent>
                <h1>Créer un Utilisateur</h1>
            </CardContent>
            <CardContent>
                <form onSubmit={HandleSubmit}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                id="firstName"
                                name="firstName"
                                label="Prénom"
                                fullWidth
                                value={data.firstName}
                                onChange={HandleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                id="lastName"
                                name="lastName"
                                label="Nom"
                                fullWidth
                                value={data.lastName}
                                onChange={HandleChange}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                required
                                id="email"
                                name="email"
                                label="Email"
                                fullWidth
                                value={data.email}
                                onChange={HandleChange}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                error={wrongPassword}
                                required
                                id="password"
                                name="password"
                                label="Mot de passe"
                                autoComplete="password"
                                type={showPassword ? 'text' : 'password'}
                                fullWidth
                                value={data.password}
                                onChange={(e) => {
                                    setWrongPassword(false)
                                    HandleChange(e)
                                }}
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
                        <Grid item xs={12}>
                            <TextField
                                error={wrongPassword}
                                helperText={wrongPassword?"Les mots de passe ne correspondent pas.":""}
                                required
                                id="passwordConfirm"
                                name="passwordConfirm"
                                label="Confirmation du mot de passe"
                                autoComplete="password"
                                type={showConfirmPassword ? 'text' : 'password'}
                                fullWidth
                                value={data.passwordConfirm}
                                onChange={(e) => {
                                    setWrongPassword(false)
                                    HandleChange(e)
                                }}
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
                        variant="contained"
                        color="primary"
                        style={{
                            marginTop : '20px',
                        }}
                    >
                        Créer
                    </Button>
                </form>
            </CardContent>
        </Card>
    </>
  )
}
