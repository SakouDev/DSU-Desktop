import { Autocomplete, Box, Button, Card, CardContent, TextField } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import React, { useEffect } from 'react'
import './Room.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function DeleteType({data, setData}) {

    const [room, setRoom] = React.useState(null)

    const HandleSubmit = (event) => {
        event.preventDefault()
        if(room != null){
            APIService.delete(`rooms/${room._id}`)
            .then((res) => {
                toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
                setRoom(null)
                setData([])
            })
            .catch((error) => {
                toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            })
        }
    }
    if (data.length == 0) return <Loader/>
    
  return (
    <Card>
        <Box
          component="form"
          sx={{
          '& .MuiTextField-root': { m: 1, width: '25ch' },
          }}
          noValidate
          onSubmit={HandleSubmit}
          autoComplete="off"
        >
            <CardContent>
                <h1>Supprimer une salle</h1>
                <Autocomplete 
                    value={room}
                    onChange={(event, value) => setRoom(value)}
                    getOptionLabel={(option:any) => option.name} 
                    groupBy={(option) => option.floor} 
                    options={data}
                    sx={{ width: 300 }}
                    renderInput={(params) => <TextField {...params} label="Salle :" variant="outlined" />}
                />
            </CardContent>
            <CardContent>
                <Button
                    type="submit"
                    color="error"
                    variant="contained"
                >
                    Supprimer
                </Button>
            </CardContent>
        </Box>
    </Card>
  )
}
