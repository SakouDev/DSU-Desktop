import { Box, Button, Card, CardContent, TextField } from '@mui/material'
import { APIService } from 'API/APIService'
import './Type.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useState } from 'react';

export default function CreateType({ CallDatabase }) {

    const initialState = {
        name: ''
    }

    const [data, setData] = useState(initialState)

    function HandleSubmit(event: any) {
        event.preventDefault()

        const DataSend: any = {
            name: data.name,
        }

        APIService.post('types', DataSend)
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
                    <h1> Créer un Type de Matériel </h1>
                    <TextField
                        value={data.name}
                        onChange={HandleChange}
                        required
                        label="Type de Matériel"
                        name="name"
                    />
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
