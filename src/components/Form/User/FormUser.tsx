import React, { useEffect, useState } from 'react'
import { Grid } from '@mui/material'
import CreateUser from './CreateUser'
import DeleteUser from './DeleteUser'
import UpdateUser from './UpdateUser'
import { APIService } from 'API/APIService'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export default function FormUser() {

    const [data, setData] = useState([])

    function CallDatabase() {
        APIService.get('users')
        .then((element) => {
            setData(element.data)
        })
        .catch((error) => {
            toast.error(error.response.data.message ? error.response.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
        })
    }

    useEffect(() => {
        if (data.length == 0) {
            CallDatabase()
        }
    }, [data])

    return (
        <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
                <CreateUser CallDatabase={CallDatabase} />
                &nbsp;
                <DeleteUser data={data} setData={setData} />
            </Grid>
            <Grid item xs={12} sm={6}>
                <UpdateUser data={data} setData={setData} />
            </Grid>
        </Grid>
    )
}
