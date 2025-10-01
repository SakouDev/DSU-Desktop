import { Card, CardContent, Autocomplete, TextField, Button } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import React, { useEffect } from 'react'
import './User.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function DeleteUser({data, setData}) {

    const [user, setUser] = React.useState(null)

    const HandleSubmit = () => {
        if(user != null){
            APIService.delete(`users/${user._id}`)
            .then((res) => {
                toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
                setData([])
                setUser(null)
            })
            .catch((error) => {
                toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            })
        }
    }

  return (
    <Card>
        <CardContent>
            <h1>Supprimer un Utilisateur</h1>
        </CardContent>
        <CardContent 
            style={{
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center'
            }}
        >
            <Autocomplete 
                value={user}
                onChange={(event, value) => setUser(value)}
                getOptionLabel={(option:any) => {return option.firstName + " " + option.lastName}} 
                groupBy={(option) => option.firstName.toUpperCase().charAt(0)}
                options={data}
                sx={{ width: 300 }}
                renderInput={(params) => <TextField {...params} label="Utilisateur :" variant="outlined" />}
            />
            <Button 
                onClick={HandleSubmit} 
                color="error"
                variant="contained"
            >
                Supprimer
            </Button>
        </CardContent>
    </Card>
  )
}
