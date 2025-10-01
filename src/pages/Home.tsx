import { Card, CardContent, Divider, Grid } from '@mui/material';
import Loader from 'components/Loader';
import Today from 'components/Today/Today';
import React, { useState } from 'react'

export default function Home() {

    const [data, setData] = useState(null)

    // if(!data) return <Loader />

    return (
        <Card>
            <Divider />
            <CardContent style={{backgroundColor:'#969696'}}>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <Today />
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}
