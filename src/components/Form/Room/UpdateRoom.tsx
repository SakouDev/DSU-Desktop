import { Card, CardContent, Grid, TextField, Button, MenuItem, Autocomplete } from '@mui/material'
import { APIService } from 'API/APIService';
import Loader from 'components/Loader';
import React, { useState } from 'react'
import './Room.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function UpdateType({ data, setData }) {

    const [room, setRoom] = useState(null)

    const HandleSubmit = (e: any) => {
        e.preventDefault();

        const DataSend = {
            name: room.name,
            floor: room.floor,
            slots : room.slots
        }

        APIService.put(`rooms/${room._id}`, DataSend)
            .then((res) => {
                toast.success(res.data.message ? res.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
                setRoom(null)
                setData([])
            })
            .catch((error) => {
                toast.error(error.response.data.message ? error.response.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
            })
    }

    const HandleChange = (e) => {
        const { name, value } = e.target
        setRoom({ ...room, [name]: value })
    }

    if (data == null) return <Loader />


    return (
        <>
            <Card>
                <CardContent>
                    <h1> Modifier une salle</h1>
                </CardContent>
                <CardContent>
                    <Autocomplete
                        value={room}
                        onChange={(event, value) => setRoom(value)}
                        getOptionLabel={(option: any) => option.name}
                        groupBy={(option) => {
                            return `${option.floor}${option.floor == 1 ? 'er' : 'ème'} étage`
                        }}
                        options={data}
                        sx={{ width: 300 }}
                        style={{ margin: 'auto' }}
                        renderInput={(params) => <TextField {...params} label="Salle :" variant="outlined" />}
                    />
                </CardContent>
                {room &&
                    <CardContent>
                        <form onSubmit={HandleSubmit}>
                            <Grid container spacing={2}>
                                <Grid item xs={6}>
                                    <TextField
                                        value={room.name}
                                        onChange={HandleChange}
                                        required
                                        fullWidth
                                        label="Nom"
                                        name="name"
                                    />
                                </Grid>
                                <Grid item xs={3}>
                                    <TextField
                                        value={room.floor}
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
                                        value={room.slots}
                                        onChange={HandleChange}
                                        required
                                        type="number"
                                        fullWidth
                                        label="Nombre de places"
                                        name="slots"
                                    />
                                </Grid>
                            </Grid>
                            <Button
                                type="submit"
                                variant="contained"
                                color="primary"
                                style={{
                                    marginTop: '20px',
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
