import { Card, CardContent, Grid, TextField, Button, MenuItem, Autocomplete } from '@mui/material'
import { APIService } from 'API/APIService';
import Loader from 'components/Loader';
import React, { useState } from 'react'
import './Association.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function UpdateAssociation({data, setData}) {

    const initialState = {
        _id : '',
        name : '',
        manager : '',
        address : '',
        mail : '',
        phone : '',
    }

    const [association, setAssociation] = useState(null)
    
    const HandleSubmit = (e : any) => {
        e.preventDefault();

        const DataSend = {
            name: association.name,
            manager: association.manager,
            address: association.address,
            phone: association.phone,
            mail: association.mail,
        }

        APIService.put(`associations/${association._id}`, DataSend)
        .then((res) => {
            toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            setAssociation(initialState)
            setData([])
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }
    
    const HandleChange = (e) => {
        const {name , value} = e.target
        setAssociation({...association, [name] : value})
    }

  return (
    <>
        <Card>
            <CardContent>
                <h1>Modifier une Association</h1>
            </CardContent>
            <CardContent>
                <Autocomplete 
                    onChange={(event, value) => setAssociation(value)}
                    getOptionLabel={(option:any) => {return option.name}} 
                    groupBy={(option) => option.name.toUpperCase().charAt(0)}
                    options={data}
                    sx={{ width: 300 }}
                    style={{margin: 'auto'}}
                    renderInput={(params) => <TextField {...params} label="Association :" variant="outlined" />}
                />
            </CardContent>
            {(association) &&    
            <CardContent>
                <form onSubmit={HandleSubmit}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                id="name"
                                name="name"
                                label="Nom"
                                fullWidth
                                value={association.name}
                                onChange={HandleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                id="manager"
                                name="manager"
                                label="Manageur"
                                fullWidth
                                value={association.manager}
                                onChange={HandleChange}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                required
                                id="address"
                                name="address"
                                label="Adresse"
                                fullWidth
                                value={association.address}
                                onChange={HandleChange}
                            />
                        </Grid>
                        <Grid item xs={8}>
                            <TextField
                                required
                                id="mail"
                                name="mail"
                                label="Email"
                                fullWidth
                                value={association.mail}
                                onChange={HandleChange}
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                required
                                id="phone"
                                name="phone"
                                label="Téléphone"
                                fullWidth
                                value={association.phone}
                                onChange={HandleChange}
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
