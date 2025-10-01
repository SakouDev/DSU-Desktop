import { Card, CardContent, Grid, TextField, Button, MenuItem, Autocomplete } from '@mui/material'
import { APIService } from 'API/APIService';
import Loader from 'components/Loader';
import React, { useState } from 'react'
import './Type.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function UpdateType({data, setData}) {

    const [type, setType] = useState(null)

    const HandleSubmit = (e : any) => {
        e.preventDefault();

        const DataSend = {
            name: e.target.name.value
        }

        APIService.put(`types/${type._id}`, DataSend)
        .then((res) => {
            toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            setType(null)
            setData([])
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }

    const HandleChange = (e) => {
        const {name , value} = e.target
        setType({...type, [name] : value})
    }

    console.log(type)

    if (data == null) return <Loader />

    data.sort((a,b) => a.name - b.name)

  return (
    <>
        <Card>
            <CardContent>
                <h1> Modifier un Type de Matériel</h1>
            </CardContent>
            <CardContent>
                <Autocomplete 
                    value={type}
                    onChange={(event, value) => setType(value)}
                    getOptionLabel={(option:any) => {return option.name}} 
                    groupBy={(option) => option.name.toUpperCase().charAt(0)}
                    options={data}
                    sx={{ width: 300 }}
                    style={{margin: 'auto'}}
                    renderInput={(params) => <TextField {...params} label="Type :" variant="outlined" />}
                />
            </CardContent>
            {type &&
            <CardContent>
                <form onSubmit={HandleSubmit}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={12}>
                            <TextField
                                value={type.name}
                                onChange={HandleChange}
                                required
                                id="name"
                                name="name"
                                label="Nom"
                                fullWidth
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
                        Mettre à jour
                    </Button>
                </form>
            </CardContent>
            }
        </Card>
    </>
  )
}
