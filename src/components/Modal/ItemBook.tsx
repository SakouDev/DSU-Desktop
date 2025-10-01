import { Modal, Card, Button, CardContent, MenuItem, Grid, TextField, Box } from '@mui/material'
import { APIService} from 'API/APIService';
import Loader from 'components/Loader';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

import { DateRange } from 'react-date-range'
import { addDays } from 'date-fns'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import * as rdrLocales from 'react-date-range/dist/locale'
import dayjs from 'dayjs';

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ItemBorrowModal({borrowModal, setBorrowModal, id, userId, cookies}) {
    const navigate = useNavigate()
    const [users, setUsers] = useState(null)
    const [associations, setAssociations] = useState(null)
    const [range, setRange] = useState([
        {
          startDate: new Date(),
          endDate: addDays(new Date(), 7),
          key: 'selection'
        }
    ])
    
    useEffect(() => {
        APIService.get('users')
        .then((response) => setUsers(response.data))
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")    
        })
        APIService.get('associations')
        .then((response) => setAssociations(response.data))
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }, [])

    function HandleSubmit(event : any){
        event.preventDefault()
        const data : any = {
            itemList : [{
                id : id
            }],
            userId: userId,
            associationId: event.target.association.value,
            plannedBorrowDate: dayjs(range[0].startDate).format('YYYY-MM-DD'),
            plannedReturnDate: dayjs(range[0].endDate).format('YYYY-MM-DD'),
        }
        console.log(data)
        APIService.post(`bookingitems/book`, data)
        .then((res) => {
            toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
            setBorrowModal(false)
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }


    if(users === null || associations === null) return <Loader/>
  return (
    <Modal
        open={borrowModal}
        onClose={() => setBorrowModal(false)}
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
            display:'flex',
            justifyContent:'center'
        }}>      
            <form onSubmit={HandleSubmit}>
                <CardContent>
                    <h2 style={{textAlign:'center', marginBottom:'10px'}}>Réserver le matériel ?</h2>
                </CardContent>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <TextField
                                required      
                                id="outlined-required"
                                label="User"
                                select
                                name="user"
                                fullWidth
                                disabled
                                defaultValue={cookies.Access.userId}
                            >
                                {users.map((user: any) => (
                                    <MenuItem key={user._id} value={user._id}>
                                        {user.lastName} {user.firstname}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                required      
                                id="outlined-required"
                                label="Association"
                                select
                                name="association"
                                fullWidth
                            >
                                {associations.map((association: any) => (
                                    <MenuItem key={association._id} value={association._id}>
                                        {association.name}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                    </Grid>
                </CardContent>
                <CardContent>
                    <DateRange
                        onChange={item => setRange([item.selection])}
                        editableDateInputs={true}
                        moveRangeOnFirstSelection= {false}
                        ranges={range}
                        months={2}
                        direction="horizontal"
                        className="calendarElement"
                        locale={rdrLocales.fr}
                    />
                </CardContent>
                <CardContent>
                    <Button variant="contained" color="success" type="submit">
                        Confirmer
                    </Button>
                </CardContent>
            </form>
        </Card>
    </Modal>
  )
}
