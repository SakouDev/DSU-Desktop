import { Autocomplete, Box, Button, Card, CardContent, TextField } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import React, { useEffect } from 'react'
import './Type.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function DeleteType({data, setData}) {

    const [type, setType] = React.useState(null)

    const HandleSubmit = (event) => {
        event.preventDefault()
        if(type != null){
            APIService.delete(`types/${type._id}`)
            .then((res) => {
                toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
                setType(null)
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
                <h1>Supprimer un Type de Matériel</h1>
                <Autocomplete 
                    value={type}
                    onChange={(event, value) => setType(value)}
                    getOptionLabel={(option:any) => option.name} 
                    groupBy={(option) => option.name.toUpperCase().charAt(0)}
                    options={data}
                    sx={{ width: 300 }}
                    renderInput={(params) => <TextField {...params} label="Type :" variant="outlined" />}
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
