import { Button, Card, CardContent, MenuItem, TextField, Typography, Box, Grid, CardActions, Autocomplete, Divider } from '@mui/material'
import { margin } from '@mui/system'
import { APIService } from 'API/APIService'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import dayjs from 'dayjs';

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Cart({ setCart, cart, userId, cartDate }) {

    const navigate = useNavigate()
    const [associations, setAssociations] = useState([])
    const [association, setAssociation] = useState(null)

    useEffect(() => {
        APIService.get('associations')
            .then((response) => setAssociations(response.data))
            .catch((error) => {
                toast.error(error.response.data.message ? error.response.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
            })
    }, [])

    function HandleSubmit(event: any) {
        event.preventDefault()

        if (association._id === '') {
            toast.warn('Veuillez choisir une association')
            return
        }

        const data: any = {
            itemList: [],
            userId: userId,
            associationId: association._id,
            plannedBorrowDate: dayjs(cartDate.startDate).format('YYYY-MM-DD'),
            plannedReturnDate: dayjs(cartDate.endDate).format('YYYY-MM-DD')
        }

        data.itemList = cart.map((item) => {
            return {
                id: item._id
            }
        })

        APIService.post('bookingitems/book', data)
            .then((res) => {
                toast.success(res.data.message ? res.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
                navigate('/table')
                setCart([])
            })
            .catch((error) => {
                toast.error(error.response.data.message ? error.response.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
            })
    }

    if (cart.length === 0) {
        return (
            <Card style={{ flex: 1 }}>
                <CardContent style={{ height: '89vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography align='center' variant="h3" component="h1">
                        Votre panier est vide.
                    </Typography>
                </CardContent>
            </Card>
        )
    }

    return (
        <>
            <Card style={{ flex: 1 }}>
                <CardContent>
                    <Typography align='center' variant="h3" component="h1">
                        Réservation
                    </Typography>
                </CardContent>
                <CardContent style={{ maxHeight: '75vh', overflowY: 'scroll' }}>
                    <form onSubmit={HandleSubmit}>
                        <Grid
                            spacing={2}
                            alignItems="center"
                            justifyContent="center"
                            container
                            style={{
                                marginBottom: '2vh'
                            }}
                        >
                            <Grid item xs={12} container justifyContent={'center'}>
                                <Grid item xs={6} container justifyContent={'center'}>
                                    <Typography align='center' variant="h4" component="h1">
                                        Du : {dayjs(cartDate.startDate).format('DD-MM-YYYY')}
                                        &nbsp;au {dayjs(cartDate.endDate).format('DD-MM-YYYY')}
                                    </Typography>
                                </Grid>
                            </Grid>
                            <Grid item xs={12}>
                                <Divider />
                            </Grid>
                            <Grid item xs={3}>
                                <Typography align='center' variant="h4" component="div">
                                    Nom
                                </Typography>
                            </Grid>
                            <Grid item xs={3}>
                                <Typography align='center' variant="h4" component="div">
                                    Type
                                </Typography>
                            </Grid>
                            <Grid item xs={1}>
                                <Button
                                    color='error'
                                    fullWidth
                                    onClick={() => {
                                        setCart([])
                                    }}
                                    variant="contained"
                                >
                                    Vider
                                </Button>
                            </Grid>
                            {cart.map((item, i) => (
                                <Grid
                                    style={{ minHeight: '10vh' }}
                                    spacing={2}
                                    alignItems="center"
                                    justifyContent="center"
                                    key={i}
                                    container
                                >

                                    <Grid item xs={3}>
                                        <Typography align='center' variant="h6" component="div">
                                            {item.name || 'Aucun nom'}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={3}>
                                        <Typography align='center' variant="h6" component="div">
                                            {item.type}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={1}>
                                        <Button
                                            color='error'
                                            fullWidth
                                            onClick={() => {
                                                setCart(cart.filter(element => element._id !== item._id))
                                            }}
                                        >
                                            <DeleteIcon />
                                        </Button>
                                    </Grid>
                                </Grid>
                            ))}
                            <Grid item container justifyContent='center' alignItems='center' spacing={5} xs={12}>
                                <Grid item container justifyContent='center' alignItems='center' xs={1}>
                                    {association && (
                                        association.subscription
                                            ?
                                            <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%' }}>
                                                <CheckCircleIcon color='success' />
                                                <h4>Payé</h4>
                                            </div>
                                            :
                                            <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%' }}>
                                                <ErrorIcon color='error' />
                                                <h4>Non payé</h4>
                                            </div>
                                    )
                                    }
                                </Grid>
                                <Grid item xs={3}>
                                    <Autocomplete
                                        onChange={(event, value) => setAssociation(value)}
                                        getOptionLabel={(option: any) => { return option.name }}
                                        options={associations}
                                        sx={{ width: 300 }}
                                        style={{ margin: 'auto' }}
                                        renderInput={(params) => <TextField {...params} label="Association :" variant="outlined" />}
                                    />
                                </Grid>
                                <Grid item xs={3}>
                                    <Button type='submit' variant='contained'>Valider la réservation</Button>
                                </Grid>
                            </Grid>
                        </Grid>


                    </form>
                </CardContent>
            </Card>
        </>
    )
}
