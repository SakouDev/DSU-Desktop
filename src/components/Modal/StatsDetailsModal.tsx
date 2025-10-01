import { Modal, Card, Button, CardContent, Grid, CardActions } from '@mui/material'
import Loader from 'components/Loader';
import React, { useEffect, useState } from 'react'


export default function StatsDetailsModal({ statsDetailsModal, setStatsDetailsModal, data, value }) {

    console.log(data)
    console.log(value)

    const [stats, setStats] = useState([])
    
    useEffect(() => {
        if (value.length == 0) {
            setStats(data)
        } else {
            setStats(value)
        }
    }, [value])

    if (data.length == 0) return <Loader />

    return (
        <Modal
            open={statsDetailsModal}
            onClose={() => setStatsDetailsModal(false)}
        >
            <Card sx={{
                position: 'absolute' as 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 1000,
                bgcolor: 'background.paper',
                boxShadow: 24,
                p: 4,
            }}>
                <CardContent style={{ flex: 1 }} >
                    {stats.length > 0 &&
                        <Grid id='captureElement' container spacing={2} style={{ maxHeight: '80vh', overflowY: 'auto' }}>
                            {stats.map((stat) => (
                                <Grid item xs={12}>
                                    <Card>
                                        <CardContent>
                                            <h1>{stat.name}</h1>
                                        </CardContent>
                                        <CardContent>
                                            <Grid container spacing={2}>
                                                <Grid item container justifyContent={'center'} xs={4}>
                                                    <p>Réservation : {stat.reservation}</p>
                                                </Grid>
                                                <Grid item container justifyContent={'center'} xs={4}>
                                                    <p>Annulation : {stat.annulation}</p>
                                                </Grid>
                                                <Grid item container justifyContent={'center'} xs={4}>
                                                    <p>Emprunt : {stat.emprunt}</p>
                                                </Grid>
                                                <Grid item container justifyContent={'center'} xs={4}>
                                                    <p>Rendu : {stat.rendu}</p>
                                                </Grid>
                                                <Grid item container justifyContent={'center'} xs={4}>
                                                    <p>Refus : {stat.refus}</p>
                                                </Grid>
                                            </Grid>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    }
                </CardContent>
                <CardActions>
                    <Button
                        variant='contained'
                        onClick={() => setStatsDetailsModal(false)}
                    >
                        Fermer
                    </Button>
                </CardActions>
            </Card>
        </Modal>
    )
}
