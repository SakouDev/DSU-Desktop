import { Box, Button, Card, CardContent, Grid, TextField } from '@mui/material'
import { APIService } from 'API/APIService'
import './Room.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useState } from 'react';

export default function CreateRoom({ CallDatabase }) {

    const initialState = {
        name: '',
        floor: 0,
        slots: 0
    }

    const [data, setData] = useState(initialState)

    function HandleSubmit(event: any) {
        event.preventDefault()

        const DataSend: any = {
            name: data.name,
            floor: data.floor,
            slots: data.slots
        }

        APIService.post('rooms', DataSend)
            .then((res) => {
                toast.success(res.data.message ? res.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
                setData(initialState)
                CallDatabase()
            })
            .catch((error) => {
                console.log(error)
                toast.error(error.response.data.message ? error.response.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
            })
    }

    const HandleChange = (event) => {
        const { name, value } = event.target
        setData({ ...data, [name]: value })
    }

    return (
        <Card>
            <form onSubmit={HandleSubmit}>
                <CardContent>
                    <h1> Créer une salle </h1>
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <TextField
                                value={data.name}
                                onChange={HandleChange}
                                required
                                fullWidth
                                label="Nom"
                                name="name"
                            />
                        </Grid>
                        <Grid item xs={3}>
                            <TextField
                                value={data.floor}
                                onChange={HandleChange}
                                required
                                type="number"
                                fullWidth
                                label="Étage"
                                name="floor"
                            />
                        </Grid>
                        <Grid item xs={3}>
                            <TextField
                                value={data.slots}
                                onChange={HandleChange}
                                required
                                type="number"
                                fullWidth
                                label="Nombre de places"
                                name="slots"
                            />
                        </Grid>
                    </Grid>
                </CardContent>
                <CardContent>
                    <Button variant="contained" color="success" type="submit">
                        Créer
                    </Button>
                </CardContent>
            </form>
        </Card>
    )
}
