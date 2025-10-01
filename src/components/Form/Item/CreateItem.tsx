import { Autocomplete, Box, Button, Card, CardContent, FormControlLabel, MenuItem, Switch, TextField } from '@mui/material'
import Grid from '@mui/material/Grid'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Item.css'
import { conditions } from 'renderer/App'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function CreateItem({ CallDatabase }) {

    const initialState = {
        name: '',
        type: null,
        condition: ''
    }

    const [data, setData] = useState(initialState)
    const [types, setTypes] = useState(null)

    useEffect(() => {
        APIService.get('types')
        .then((response) => {
            setTypes(response.data)
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }, [])

    const HandleChange = (e) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    function HandleSubmit(event: any) {
        event.preventDefault()

        if (data.type == null) {
            toast.error("Veuillez sélectionner un type.")
            return
        }

        if (data.condition === '') {
            toast.error("Veuillez sélectionner une condition.")
            return
        }

        const DataSend: any = {
            name: data.name,
            type: data.type,
            condition: data.condition
        }

        APIService.post('items', DataSend)
            .then((res) => {
                toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
                setData(initialState)
                CallDatabase()
            })
            .catch((error) => {
                toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            })
    }

    if (types == null) return <Loader />

    return (
        <Card style={{ flex: 1 }}>
            <form onSubmit={HandleSubmit}>
                <CardContent>
                    <h1> Crée un matériel </h1>
                </CardContent>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                required
                                label="Nom"
                                name="name"
                                fullWidth
                                value={data.name}
                                onChange={HandleChange}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <Autocomplete
                                value={data.type}
                                onChange={(e, value) => setData({ ...data, type: value })}
                                getOptionLabel={(option: any) => option.name}
                                options={types}
                                renderInput={(params) =>
                                    <TextField
                                        name='type'
                                        fullWidth
                                        {...params}
                                        label="Type :"
                                        variant="outlined"
                                    />
                                }
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                label="Condition"
                                select
                                name="condition"
                                fullWidth
                                value={data.condition}
                                onChange={HandleChange}
                            >
                                {conditions.map((conditions: any) => (
                                    <MenuItem key={conditions.value} value={conditions.value}>
                                        {conditions.name}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                    </Grid>
                </CardContent>

                <CardContent>
                    <Button variant="contained" color="success" type="submit">
                        Confirmer
                    </Button>
                </CardContent>
            </form>
        </Card>
    )
}
