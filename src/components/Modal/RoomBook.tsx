import { Modal, Card, Button, CardContent, MenuItem, Grid, TextField, CardActions, Divider, Collapse, Typography, Autocomplete, Chip } from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { APIService } from 'API/APIService';
import Loader from 'components/Loader';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

import { Calendar } from 'react-date-range'
import dayjs from 'dayjs';

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useCookies } from 'react-cookie';
import { roomStatuses } from 'renderer/App'

const daysList = [{ name: 'Lundi' }, { name: 'Mardi' }, { name: 'Mercredi' }, { name: 'Jeudi' }, { name: 'Vendredi' }, { name: 'Samedi' }, { name: 'Dimanche' }]

const periodicityMethods = ['Hebdomadaire', 'Quinzomadaire', 'Mensuelle']

export default function RoomBook({ roomBookingModal, setRoomBookingModal, timeSlots, rooms, date }) {
    const navigate = useNavigate()

    const [associations, setAssociations] = useState(null)
    const [cookies, setCookie, removeCookie] = useCookies(['Access']);
    const [periodBool, setPeriodBool] = useState(false)

    const [periodicityDays, setPeriodicityDays] = useState([])
    const fixedOptions = [];
    const [periodicityMethod, setPeriodicityMethod] = useState(null)
    const [periodicityEndDate, setPeriodicityEndDate] = useState(null)

    const [startTime, setStartTime] = useState(null)
    const [endTime, setEndTime] = useState(null)

    const initialState = {
        roomId: '',
        userId: cookies.Access.userId,
        associationId: '',
        title: '',
        numberOfPeople: 0,
        comment: '',
        informations: []
    }

    const [data, setData] = useState(initialState)

    useEffect(() => {
        APIService.get('associations')
            .then((res) => {
                setAssociations(res.data)
            })
            .catch((err) => {
                toast.error("tamer")
            })
    }, [])

    const HandleChange = (e) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }
    const processBookingData = () => {
        let result = {
            date: dayjs(date).hour(startTime.split(':')[0]).minute(startTime.split(':')[1]).format('YYYY-MM-DDTHH:mm:00'),
            duration: (timeSlots.indexOf(endTime)-timeSlots.indexOf(startTime))*0.5
        }

        return [result]
    }

    function HandleSubmit(event: any) {
        event.preventDefault()
        data.informations = processBookingData()

        APIService.post(`rooms/book`, data)
            .then((res) => {
                toast.success(res.data.message ? res.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
                setRoomBookingModal(false)
            })
            .catch((error) => {
                toast.error(error.response.data.message ? error.response.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
            })

        
    }

    if (associations == null) return <Loader />

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Modal
                open={roomBookingModal}
                onClose={() => setRoomBookingModal(false)}
            >
                <Card sx={{
                    position: 'absolute' as 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 850,
                    bgcolor: 'background.paper',
                    boxShadow: 24,
                    p: 4,
                }}>
                    <form onSubmit={HandleSubmit}>
                        <CardContent>
                            <h2 style={{ textAlign: 'center', marginBottom: '10px' }}>Réservation de salle </h2>
                        </CardContent>
                        <CardContent>

                            <Grid container spacing={2}>
                                <Grid item xs={6}>
                                    <TextField
                                        required
                                        label="Titre"
                                        name="title"
                                        fullWidth
                                        value={data.title}
                                        onChange={HandleChange}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        required
                                        label="Date"
                                        name="date"
                                        fullWidth
                                        value={date.toLocaleDateString('fr')}
                                        disabled
                                    />
                                </Grid>
                                <Grid container spacing={2} item xs={12} justifyContent={'center'}>

                                    <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center' }}>
                                        <div style={{ width: '50%' }}>
                                            <Button fullWidth variant="contained" sx={{ marginBottom: '4%' }} onClick={() => setPeriodBool(!periodBool)}>Périodicité</Button>
                                        </div>
                                    </Grid>
                                    <Collapse in={periodBool}>
                                        <Grid item xs={12} container sx={{ width: 786, paddingLeft: 2 }} spacing={2}>



                                            <Grid item xs={12}>
                                                <Autocomplete
                                                    multiple
                                                    value={periodicityDays}
                                                    onChange={(event, newValue) => {
                                                        setPeriodicityDays([
                                                            ...newValue.filter((option) => fixedOptions.indexOf(option) === -1),
                                                        ]);
                                                    }}
                                                    options={daysList}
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
                                                        <TextField {...params} label="Jours" />
                                                    )}
                                                />
                                            </Grid>


                                            <Grid item xs={6}>
                                                <TextField
                                                    label="Fréquence"
                                                    name="method"
                                                    select
                                                    fullWidth
                                                    value={periodicityMethod}
                                                    onChange={(e) => setPeriodicityMethod(e.target.value)}
                                                >
                                                    {periodicityMethods.map((method: any) => (
                                                        <MenuItem key={method} value={method}>
                                                            {method}
                                                        </MenuItem>
                                                    ))}
                                                </TextField>
                                            </Grid>
                                            <Grid item xs={6}>
                                                <DatePicker
                                                    label="Fin"
                                                    value={periodicityEndDate}
                                                    onChange={(value) => setPeriodicityEndDate(value)}
                                                    slotProps={{ textField: { fullWidth: true } }}
                                                />

                                            </Grid>
                                        </Grid>
                                    </Collapse>
                                </Grid>

                                <Grid item xs={6}>
                                    <TextField
                                        required
                                        label="Salle"
                                        select
                                        name="roomId"
                                        value={data.roomId}
                                        fullWidth
                                        onChange={HandleChange}
                                    >
                                        {rooms.map((room: any) => {
                                            return <MenuItem key={room._id} value={room._id}>
                                                {room.name}
                                            </MenuItem>
                                        })}
                                    </TextField>
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        required
                                        label="Association"
                                        select
                                        name="associationId"
                                        value={data.associationId}
                                        fullWidth
                                        onChange={HandleChange}
                                    >
                                        {associations.map((association: any) => (
                                            <MenuItem key={association._id} value={association._id}>
                                                {association.name}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        required
                                        label="Status"
                                        select
                                        name="status"
                                        fullWidth
                                        defaultValue={''}
                                    >
                                        {roomStatuses.map((status, i) => (
                                            <MenuItem key={i} value={i + 1}>
                                                {status.name}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>

                                <Grid item xs={6}>
                                    <TextField
                                        required
                                        label="Nombre de personnes"
                                        name="numberOfPeople"
                                        fullWidth
                                        type='number'
                                        value={data.numberOfPeople}
                                        onChange={HandleChange}
                                    >

                                    </TextField>
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        required
                                        label="De"
                                        select
                                        name="startTime"
                                        fullWidth
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                    >
                                        {timeSlots.map((timeSlot, i) => (
                                            <MenuItem key={i} value={timeSlot}>
                                                {timeSlot}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        required
                                        label="à"
                                        select
                                        name="endTime"
                                        fullWidth
                                        disabled={startTime == null}
                                        value={endTime}
                                        onChange={(e) => setEndTime(e.target.value)}
                                    >
                                        {timeSlots.slice(timeSlots.indexOf(startTime)+1).map((timeSlot, i) => (
                                            <MenuItem key={i} value={timeSlot}>
                                                {timeSlot}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        label="Commentaire"
                                        multiline
                                        rows={3}
                                        sx={{ width: 754 }}
                                        name="comment"
                                        value={data.comment}
                                        onChange={HandleChange}
                                    />
                                </Grid>
                            </Grid>
                            {/* <Calendar
                            onChange={item => setDate(item)}
                            date={date}
                        /> */}
                        </CardContent>
                        <CardActions sx={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ width: '50%' }}>

                                <Button variant="contained" fullWidth color="success" type="submit">
                                    Confirmer
                                </Button>
                            </div>
                        </CardActions>
                    </form>
                </Card >
            </Modal >
        </LocalizationProvider>
    )
}
