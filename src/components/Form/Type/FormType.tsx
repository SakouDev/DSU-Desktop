import React, { useEffect, useState } from 'react'
import { Grid } from '@mui/material'
import CreateType from './CreateType'
import DeleteType from './DeleteType'
import UpdateType from './UpdateType'
import { APIService } from 'API/APIService'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function FormType() {

    const[data, setData] = useState([])

    function CallDatabase(){
        APIService.get('/types')
        .then((res) => {
            setData(res.data)
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }

    useEffect(() => {
        if (data.length == 0){
            CallDatabase()
        }
    }, [data])

    return (
        <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
                <CreateType CallDatabase={CallDatabase} />
                &nbsp;
                <DeleteType data={data} setData={setData} />
            </Grid>
            <Grid item xs={12} sm={6}>
                <UpdateType data={data} setData={setData} />
            </Grid>
        </Grid>
    )
}
