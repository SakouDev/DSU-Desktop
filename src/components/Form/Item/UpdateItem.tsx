import { Autocomplete, Box, Button, Card, CardContent, FormControlLabel, Grid, MenuItem, Switch, TextField } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { conditions } from 'renderer/App'

export default function UpdateItem({ data, setData }) {

    const initialState = {
        _id: '',
        name: '',
        type: null,
        condition: '',
        repair: false
    }

    const [types, setTypes] = useState(null)
    const [item, setItem] = useState(initialState)
    const [checked, setChecked] = useState(item?.repair);

    const HandleChange = (e) => {
        const { name, value } = e.target
        setItem({ ...item, [name]: value })
    }

    useEffect(() => {
        APIService.get('types')
            .then((response) => setTypes(response.data))
            .catch((error) => {
                toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            })
    }, [])

    function HandleSubmit(event: any) {
        event.preventDefault()

        const DataSend: any = {
            name: item.name,
            type: types.find((type: any) => type.name === item.type.name)?._id,
            condition: item.condition,
            repair: checked
        }

        console.log(DataSend)

        APIService.put(`items/${item._id}`, DataSend)
        .then((res) => {
            toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            setItem(initialState)
            setData([])
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }

    return (
        <Card style={{ flex: 1 }}>
            <form onSubmit={HandleSubmit}>
                <CardContent>
                    <h1> Modifier un objet </h1>
                </CardContent>
                <CardContent>
                    <Autocomplete
                        value = {item}
                        onChange={(event, value) => setItem(value)}
                        getOptionLabel={(option: any) => { return option.name }}
                        groupBy={(option) => option.name.toUpperCase().charAt(0)}
                        options={data}
                        sx={{ width: 300 }}
                        style={{ margin: 'auto' }}
                        renderInput={(params) => <TextField {...params} label="Matériel :" variant="outlined" />}
                    />
                </CardContent>
                {(item && item.type != null) &&
                    <CardContent>
                        <Grid container spacing={2}>
                            <Grid item xs={8}>
                                <TextField
                                    required
                                    id="outlined-required"
                                    label="Nom"
                                    name="name"
                                    fullWidth
                                    value={item.name}
                                    onChange={HandleChange}
                                />
                            </Grid>
                            <Grid item xs={4}>
                                <FormControlLabel
                                    value="top"
                                    control={<Switch checked={checked} onChange={(event) => setChecked(event.target.checked)} />}
                                    label="En Réparation?"
                                    labelPlacement="top"
                                />
                            </Grid>
                            <Grid item xs={6}>
                                <Autocomplete
                                    value={types.find((type: any) => type.name === item.type) || types.find((type: any) => type.name === item.type.name)}
                                    onChange={(event, value) => {
                                        console.log("EHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH", value)
                                        setItem({ ...item, type: value })
                                    }}
                                    disableClearable
                                    getOptionLabel={(option: any) => option.name}
                                    options={types}
                                    renderInput={(params) =>
                                        <TextField
                                            name='type'
                                            fullWidth
                                            {...params}
                                            label="Types :"
                                            variant="outlined"
                                        />
                                    }
                                />
                            </Grid>
                            <Grid item xs={6}>
                                <TextField
                                    required
                                    label="Condition"
                                    fullWidth
                                    select
                                    name="condition"
                                    value={item.condition}
                                    onChange={HandleChange}
                                >
                                    {conditions.map((condition: any) => (
                                        <MenuItem key={condition.value} value={condition.value}>
                                            {condition.name}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            </Grid>
                        </Grid>
                    </CardContent>
                }
                <CardContent>
                    <Button variant="contained" color="success" type="submit">
                        Confirmer
                    </Button>
                </CardContent>

            </form>
        </Card>
    )
}
