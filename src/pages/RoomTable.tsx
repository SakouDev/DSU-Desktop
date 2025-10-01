import { Button, Card, CardContent, Grid } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import React, { useEffect, useState } from 'react'
import './styles/RoomTableStyle.css'

import { Calendar } from 'react-date-range'
import { addDays } from 'date-fns'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import * as rdrLocales from 'react-date-range/dist/locale'
import RoomBook from 'components/Modal/RoomBook'

export default function RoomTable() {

    const [rooms, setRooms] = useState(null)
    const [agendaList, setAgendaList] = useState(null)
    const [date, setDate] = useState(new Date())
    const [roomBookingModal, setRoomBookingModal] = useState(false)

    useEffect(() => {
        APIService.get('rooms')
            .then((res) => {
                setRooms(res.data)
            })
            .catch((error) => {
                alert(error)
            })
    }, [])

    useEffect(() => {
        if (roomBookingModal == false) {
            const DataToSend = {
                date: date.setHours(23, 0, 0, 0)
            }

            APIService.post('rooms/agenda', DataToSend)
                .then((res) => {
                    setAgendaList(res.data)
                    console.log('AGENDA', res.data)
                })
                .catch((error) => {
                    console.log(error)
                })
        }
    }, [date, roomBookingModal])

    const formatTimeSlots = (dt) => {
        const newDate = new Date(dt)
        const formattedHours = newDate.getHours()
        const formattedMinutes = newDate.getMinutes() == 0 ? '00' : newDate.getMinutes()
        return `${formattedHours}:${formattedMinutes}`
    }

    const chosenDate = new Date()
    chosenDate.setHours(8, 0, 0, 0)
    const startingTime = chosenDate.getTime()
    let timeSlots = []
    for (let i = 0; i < 32; i++) {
        const resultDt = startingTime + i * 30 * 60 * 1000
        timeSlots.push(formatTimeSlots(resultDt))
    }

    if (agendaList == null) return <Loader />
    if (rooms == null) return <Loader />

    console.log(agendaList)

    return (
        <Card style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>

            <div className='AgendaMenu'>
                <Calendar
                    onChange={item => setDate(item)}
                    date={date}
                />

                <Button onClick={() => setRoomBookingModal(true)} variant='outlined' color='success'>Réservation</Button>
            </div>
            <CardContent id='RoomContainer'>
                <Grid container spacing={2} className='TimeSlotList'>
                    <Grid
                        item
                        xs={12}
                        className='TimeSlotName'
                        style={{ paddingTop: 0, paddingLeft: 0 }}
                        justifyContent={'center'}
                    >
                        <h3>
                            Horaires
                        </h3>
                    </Grid>
                    {timeSlots.map((timeSlot: any, i) => (
                        <Grid item xs={12} key={i} className='TimeSlot' style={{ paddingLeft: 0 }}>
                            {timeSlot}
                        </Grid>
                    ))}

                </Grid>
                {rooms.map((room: any, roomNb: number) => (
                    <Grid container key={roomNb} spacing={2} className='Room' >
                        <Grid item container xs={12} className='RoomName'>
                            <Grid item xs={12} >
                                <h3>{room.name}</h3>
                            </Grid>
                            <Grid item xs={12} >
                                <span>{room.floor == 1 ? room.floor + 'er' : room.floor + 'ème'} étage</span>
                            </Grid>
                        </Grid>
                        <Grid item xs={12} container justifyContent={'center'} className='TimeSlotContainer' style={{ paddingTop: 0 }}>
                            {timeSlots.map((timeslot, i) => {
                                let duration;
                                let association
                                const result = agendaList.find((agenda) => {
                                    const NameTest = room.name == agenda.room
                                    const TimeTest = agenda.data.find((time) => {
                                        duration = time.duration
                                        association = time.association
                                        return time.hour == timeslot
                                    })
                                    return NameTest && TimeTest
                                })
                                if (!result) {
                                    return <Grid key={i} item xs={12} className={'UnbookedSlot'}></Grid>
                                }
                                if (result) {
                                    return (
                                        <Grid key={i} item xs={12} style={{
                                            position: 'relative',
                                            height: '5vh',
                                            paddingLeft: 13,
                                            paddingTop: 2.5 * duration,
                                        }}
                                            className={'UnbookedSlot'}
                                        >
                                            <Card className={'BookedSlot'} >
                                                <CardContent style={{
                                                    height: `calc(${4.85 * 2 * duration}vh - 10px)`,
                                                    backgroundColor: 'rgb(89, 157, 73)',
                                                    zIndex: timeslot.length - i
                                                }} >
                                                    {`${association} ${result.title ? result.title : ''}`}
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                    )
                                }
                            })}
                        </Grid>
                    </Grid>

                ))}
            </CardContent>
            <RoomBook roomBookingModal={roomBookingModal} setRoomBookingModal={setRoomBookingModal} timeSlots={timeSlots} rooms={rooms} date={date} />
        </Card>
    )
}
