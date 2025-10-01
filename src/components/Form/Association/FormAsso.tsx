import { Grid } from '@mui/material'
import React, { useEffect, useState } from 'react'
import CreateAssociation from './CreateAssociation'
import DeleteAssociation from './DeleteAssociation'
import UpdateAssociation from './UpdateAssociation'
import { APIService } from 'API/APIService'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function FormAsso() {
    const [data, setData] = useState([])

    function CallDatabase() {
        APIService.get('associations')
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
                <CreateAssociation CallDatabase={CallDatabase} />
                &nbsp;
                <DeleteAssociation data={data} setData={setData} />
            </Grid>
            <Grid item xs={12} sm={6}>
                <UpdateAssociation data={data} setData={setData} />
            </Grid>
        </Grid>
    )
}

