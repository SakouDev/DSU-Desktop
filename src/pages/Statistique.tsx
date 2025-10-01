import { Autocomplete, Button, Card, CardActions, CardContent, Chip, Grid, TextField } from '@mui/material';
import { APIService } from 'API/APIService';
import Loader from 'components/Loader';
import StatsDetailsModal from 'components/Modal/StatsDetailsModal';
import React, { useEffect, useState } from 'react'
import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar } from 'recharts';

export const month = [
    {
        name: 'Janvier',
        value: 0
    },
    {
        name: 'Février',
        value: 1
    },
    {
        name: 'Mars',
        value: 2
    },
    {
        name: 'Avril',
        value: 3
    },
    {
        name: 'Mai',
        value: 4
    },
    {
        name: 'Juin',
        value: 5
    },
    {
        name: 'Juillet',
        value: 6
    },
    {
        name: 'Aout',
        value: 7
    },
    {
        name: 'Septembre',
        value: 8
    },
    {
        name: 'Octobre',
        value: 9
    },
    {
        name: 'Novembre',
        value: 10
    },
    {
        name: 'Décembre',
        value: 11
    },
]


export default function Statistique() {

    const [data, setData] = useState(null)
    const [statsDetailsModal, setStatsDetailsModal] = useState(false);
    const fixedOptions = [];
    const [value, setValue] = React.useState([...fixedOptions]);
    const [monthSelected, setMonthSelected] = React.useState([]);

    function requestStat(data) {
        APIService.post('stats', data)
            .then((res) => {
                setData(res.data)
            })
            .catch((error) => {
                console.log(error)
            })
    }

    function handleMonth(value) {
        setMonthSelected([
            ...fixedOptions,
            ...value.filter((option) => fixedOptions.indexOf(option) === -1),
        ]);

        const FilteredMonth: any = value.map((month) => {
            return month.value
        })

        const DataToSend = {
            monthFilters: FilteredMonth
        }

        requestStat(DataToSend)
    }

    useEffect(() => {
        requestStat({ monthFilters: [] })
    }, [])


    if (data == null) return <Loader />

    return (
        <>
            <Card>
                <CardContent style={{ height: '70vh', width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={value.length > 0 ? value : data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip formatter={(value, name: any, props) => {

                                if (name === 'reservation') {
                                    name = 'réservation'
                                }

                                const newName = name.charAt(0).toUpperCase() + name.slice(1);
                                return [value, newName]
                            }} />
                            <Bar dataKey="reservation" fill='rgb(200,100,150)' />
                            <Bar dataKey="emprunt" fill="#8884d8" />
                            <Bar dataKey="rendu" fill="#82ca9d" />
                            <Bar dataKey="refus" fill="red" />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <Autocomplete
                                multiple
                                value={value}
                                onChange={(event, newValue) => {
                                    setValue([
                                        ...newValue.filter((option) => fixedOptions.indexOf(option) === -1),
                                    ]);
                                }}
                                options={data}
                                getOptionLabel={(option) => option.name}
                                renderTags={(tagValue, getTagProps) =>
                                    tagValue.map((option, index) => (
                                        <Chip
                                            label={option.name}
                                            {...getTagProps({ index })}
                                            disabled={fixedOptions.indexOf(option) !== -1}
                                        />
                                    ))
                                }
                                renderInput={(params) => (
                                    <TextField {...params} label="Filtre par matériel" />
                                )}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <Autocomplete
                                multiple
                                value={monthSelected}
                                onChange={(event, value) => {
                                    handleMonth(value)
                                }}
                                options={month}
                                getOptionLabel={(option) => option.name}
                                renderTags={(tagValue, getTagProps) =>
                                    tagValue.map((option, index) => (
                                        <Chip
                                            label={option.name}
                                            {...getTagProps({ index })}
                                            disabled={fixedOptions.indexOf(option) !== -1}
                                        />
                                    ))
                                }
                                renderInput={(params) => (
                                    <TextField {...params} label="Filtre par mois" />
                                )}
                            />
                        </Grid>
                    </Grid>
                </CardContent>
                <CardActions>
                    <Button
                        fullWidth
                        variant='contained'
                        onClick={() => { setValue([]), setMonthSelected([]), handleMonth([]) }}
                    >
                        Supprimer tout les filtres
                    </Button>
                    <Button
                        fullWidth
                        color='success'
                        variant='contained'
                        onClick={() => setStatsDetailsModal(true)}
                    >
                        Détails stats
                    </Button>
                </CardActions>
            </Card>

            <StatsDetailsModal
                statsDetailsModal={statsDetailsModal}
                setStatsDetailsModal={setStatsDetailsModal}
                data={data}
                value={value}
            />
        </>
    )
}