import { Card, CardContent, Autocomplete, TextField, Button } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import React, { useEffect, useState } from 'react'
import './Association.css'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function DeleteAssociation({ data, setData }) {

    const initialState = {
        _id: ''
    }

    const [association, setAssociation] = useState(null)

    const HandleSubmit = () => {
        if (association != null) {
            APIService.delete(`associations/${association._id}`)
                .then((res) => {
                    toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
                    setAssociation(initialState)
                    setData([])
                })
                .catch((error) => {
                    toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
                })
        }
    }

    const HandleChange = (e) => {
        const { name, value } = e.target
        setAssociation({ ...association, [name]: value._id })
    }

    return (
        <Card>
            <CardContent>
                <h1>Supprimer une Association</h1>
            </CardContent>
            <CardContent
                style={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    alignItems: 'center'
                }}
            >
                <Autocomplete
                    onChange={(event, value) => setAssociation(value)}
                    getOptionLabel={(option: any) => { return option.name }}
                    groupBy={(option) => option.name.toUpperCase().charAt(0)}
                    options={data}
                    sx={{ width: 300 }}
                    renderInput={(params) => <TextField {...params} label="Association :" variant="outlined" name='association' value={association} onChange={HandleChange} />}
                />
                <Button
                    onClick={HandleSubmit}
                    color="error"
                    variant="contained"
                >
                    Supprimer
                </Button>
            </CardContent>
        </Card>
    )
}
