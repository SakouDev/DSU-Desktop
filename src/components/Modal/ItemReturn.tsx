import { Modal, Card, Button, CardContent, MenuItem, TextField, Grid } from '@mui/material'
import { APIService} from 'API/APIService';
import Loader from 'components/Loader';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

import { conditions } from 'renderer/App'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ItemReturnModal({returnModal, setReturnModal, id, cookies}) {
    const navigate = useNavigate()
    const [users, setUsers] = useState(null)
    const [associations, setAssociations] = useState(null)
    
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
            itemList : [
                {
                    id : id,
                    condition: event.target.condition.value,
                }
            ],
            userId: event.target.user.value,
            associationId : event.target.association.value
        }
        console.log(data)
        APIService.post("bookingitems/return", data)
        .then((res) => {
            toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }

    if(users === null || associations === null) return <Loader/>
  return (
    <Modal
        open={returnModal}
        onClose={() => setReturnModal(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
    >
        <Card sx={{
            position: 'absolute' as 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 750,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
        }}>      
            <form onSubmit={HandleSubmit}>
                <CardContent>
                    <h2 style={{textAlign:'center', marginBottom:'10px'}}>Rendre le matériel ?</h2>
                </CardContent>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={4}>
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
                        <Grid item xs={4}>
                        <TextField
                            required      
                            id="outlined-required"
                            label="Condition"
                            select
                            name="condition"
                            fullWidth
                        >
                            {conditions.map((condition: any) => (
                                <MenuItem key={condition.value} value={condition.value}>
                                    {condition.name}
                                </MenuItem>
                            ))}
                        </TextField>
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                required      
                                id="outlined-required"
                                label="Association"
                                fullWidth
                                select
                                name="association"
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
                    <Button variant="contained" color="success" type="submit">
                        Confirmer
                    </Button>
                </CardContent>
            </form>
        </Card>
    </Modal>
  )
}
