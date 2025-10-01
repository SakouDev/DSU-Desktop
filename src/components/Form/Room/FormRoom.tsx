import React, { useEffect, useState } from 'react'
import { Grid } from '@mui/material'
import CreateRoom from './CreateRoom'
import DeleteRoom from './DeleteRoom'
import UpdateRoom from './UpdateRoom'
import { APIService } from 'API/APIService'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function FormRoom() {
    
    const[data, setData] = useState([])

    function CallDatabase(){
        APIService.get('rooms')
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

    data.sort((a,b) => a.name - b.name)

    return (
        <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
                <CreateRoom CallDatabase={CallDatabase} />
                &nbsp;
                <DeleteRoom data={data} setData={setData} />
            </Grid>
            <Grid item xs={12} sm={6}>
                <UpdateRoom data={data} setData={setData} />
            </Grid>
        </Grid>
    )
}
