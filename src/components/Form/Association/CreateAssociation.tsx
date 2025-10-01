import { Card, CardContent, Grid, TextField, Button, MenuItem } from '@mui/material'
import { APIService } from 'API/APIService';
import React, { useState } from 'react'
import './Association.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function CreateAssociation({ CallDatabase }) {

    const initialState = {
        name: '',
        manager: '',
        address: '',
        mail: '',
        phone: ''
    }

    const [data, setData] = useState(initialState)

    const HandleChange = (e : any) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    const HandleSubmit = (e : any) => {
        e.preventDefault();

        const DataSend = {
            name: data.name,
            manager: data.manager,
            address: data.address,
            phone: data.phone,
            mail: data.mail
        }

        APIService.post('associations', DataSend)
            .then((res) => {
                toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
                setData(initialState)
                CallDatabase()
            })
            .catch((error) => {
                toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            })
    }

    return (
        <>
            <Card>
                <CardContent>
                    <h1>Créer une Association</h1>
                </CardContent>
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
                                    value={data.name}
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
                                    value={data.manager}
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
                                    value={data.address}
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
                                    value={data.mail}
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
                                    value={data.phone}
                                    onChange={HandleChange}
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
                            Créer l'association
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </>
    )
}
