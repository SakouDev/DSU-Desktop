import { Visibility } from '@mui/icons-material';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { Card, CardContent, Grid, TextField, Button, Autocomplete, IconButton, InputAdornment } from '@mui/material'
import { APIService } from 'API/APIService';
import Loader from 'components/Loader';
import React, { useState } from 'react'
import './User.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function UpdateUser({data, setData}) {

    const initialState = {
        firstName : '',
        lastName : '',
        email : '',
        password : '', 
        passwordConfirm : ''
    }

    const [user, setUser] = useState(null)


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

        const DataSend = {
            firstName : user.firstName,
            lastName : user.lastName,
            mail : user.mail,
            password : e.target.password.value,
        }

        APIService.put(`users/${user._id}`, DataSend)
        .then((res) => {
            toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            setData([])
            setUser(null)
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }

    const HandleChange = (event) => {
        const { name, value } = event.target
        setUser({ ...user, [name]: value })
    }

    console.log(user)

  return (
    <>
        <Card>
            <CardContent>
                <h1>Modifier un Utilisateur</h1>
            </CardContent>
            <CardContent>
                <Autocomplete 
                    value={user}
                    onChange={(event, value) => setUser(value)}
                    getOptionLabel={(option:any) => {return option.firstName + " " + option.lastName}} 
                    groupBy={(option) => option.firstName.toUpperCase().charAt(0)}
                    options={data}
                    sx={{ width: 300 }}
                    style={{margin: 'auto'}}
                    renderInput={(params) => <TextField {...params} label="Utilisateur :" variant="outlined" />}
                />
            </CardContent>
            {user &&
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
                                autoComplete="given-name"
                                value={user.firstName}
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
                                autoComplete="family-name"
                                value={user.lastName}
                                onChange={HandleChange}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                required
                                id="email"
                                name="mail"
                                label="Email"
                                fullWidth
                                autoComplete="mail"
                                value={user.mail}
                                onChange={HandleChange}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                error={wrongPassword}
                                onChange={() => setWrongPassword(false)}
                                required
                                id="password"
                                name="password"
                                label="Mot de passe"
                                autoComplete="password"
                                type={showPassword ? 'text' : 'password'}
                                fullWidth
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
                                onChange={() => setWrongPassword(false)}
                                required
                                id="passwordConfirm"
                                name="passwordConfirm"
                                label="Confirmation du mot de passe"
                                autoComplete="password"
                                type={showConfirmPassword ? 'text' : 'password'}
                                fullWidth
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
                            marginTop: 20
                        }}
                    >
                        Mettre à jour
                    </Button>
                </form>
            </CardContent>
            }
        </Card>
    </>
  )
}
