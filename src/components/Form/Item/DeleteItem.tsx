import { Autocomplete, Box, Button, Card, CardContent, FormControlLabel, MenuItem, Switch, TextField } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import React, { useEffect, useState } from 'react'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function DeleteItem({ data, setData }) {

    const [item, setItem] = useState(null)

    function HandleSubmit(event: any) {
        event.preventDefault()

        APIService.delete(`items/${item._id}`)
            .then((res) => {
                toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
                setItem(null)
                setData([])
            })
            .catch((error) => {
                toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            })
    }

    return (
        <Card style={{ flex: 1 }}>
            <Box
                component="form"
                sx={{
                    '& .MuiTextField-root': { m: 1, width: '25ch' },
                }}
                noValidate
                autoComplete="off"
                onSubmit={HandleSubmit}
            >
                <CardContent>
                    <h1> Supprimer un objet </h1>
                </CardContent>
                <CardContent
                    style={{
                        display: 'flex',
                        justifyContent: 'space-around',
                        alignItems: 'center'
                    }}
                >
                    <Autocomplete
                        value={item}
                        onChange={(event, value) => setItem(value)}
                        getOptionLabel={(option: any) => { return option.name }}
                        groupBy={(option) => option.name.toUpperCase().charAt(0)}
                        options={data}
                        sx={{ width: 300 }}
                        renderInput={(params) => <TextField {...params} label="Matériel :" variant="outlined" />}
                    />
                    <Button
                        type='submit'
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
