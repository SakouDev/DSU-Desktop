import { Grid } from '@mui/material'
import { APIService } from 'API/APIService'
import React, { useEffect, useState } from 'react'
import CreateItem from './CreateItem'
import DeleteItem from './DeleteItem'
import UpdateItem from './UpdateItem'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function FormItem() {
    const [data, setData] = useState([])

    function CallDatabase() {
        APIService.get('items')
        .then((element) => {
            setData(element.data)
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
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
                <CreateItem CallDatabase={CallDatabase} />
                &nbsp;
                <DeleteItem data={data} setData={setData} />
            </Grid>
            <Grid item xs={12} sm={6}>
                <UpdateItem data={data} setData={setData} />
            </Grid>
        </Grid>
    )
}
