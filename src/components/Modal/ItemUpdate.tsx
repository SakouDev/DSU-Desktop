import { Modal, Card, Button, CardContent, FormControlLabel, MenuItem, Switch, TextField, Grid } from '@mui/material'
import { APIService} from 'API/APIService';
import Loader from 'components/Loader';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

import { conditions } from 'renderer/App'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ItemUpdateModal({updateModal, setUpdateModal, item}) {
    const navigate = useNavigate()
    const [types, setTypes] = useState(null)
    const [checked, setChecked] = useState(item.repair);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setChecked(event.target.checked);
    };
    
    useEffect(() => {
        APIService.get('types')
        .then((response) => setTypes(response.data))
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }, [])

    function HandleSubmit(event : any){
        event.preventDefault()
        const data : any = {
            name: event.target.name.value,
            type: types.find((type: any) => type.name === event.target.type.value)?._id,
            condition: event.target.condition.value,
            repair: checked,
        }
        console.log(data)
        
        APIService.put(`items/${item._id}`, data)
        .then((res) => {
            toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
        .catch((error) => {
            toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
        })
    }

    if(types === null) return <Loader />




  return (
    <Modal
        open={updateModal}
        onClose={() => setUpdateModal(false)}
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
                    <h2 style={{textAlign:'center', marginBottom:'10px'}}>Modifer le matériel ?</h2>
                
                    <CardContent>
                <Grid container spacing={2}>
                    <Grid item xs={9}>
                        <TextField
                            required      
                            id="outlined-required"
                            label="Nom"
                            name="name"
                            fullWidth
                            defaultValue={item.name && item.name}
                        />
                    </Grid>
                    <Grid item xs={3}>
                        <FormControlLabel
                            value="top"
                            control={ <Switch checked={checked} onChange={handleChange}/> }
                            label="En Réparation?"
                            labelPlacement="top"
                        />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField
                            required      
                            id="outlined-required"
                            label="Type"
                            select
                            name="type"
                            fullWidth
                            defaultValue={item.type && item.type}
                        >
                            {types.map((type: any) => (
                                <MenuItem key={type._id} value={type.name} data-value={type._id}>
                                    {type.name}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>
                    <Grid item xs={6}>
                        <TextField
                            required      
                            id="outlined-required"
                            label="Condition"
                            fullWidth
                            select
                            name="condition"
                            defaultValue={item.condition && item.condition}
                        >
                            {conditions.map((type: any) => (
                                <MenuItem key={type.value} value={type.value}>
                                    {type.name}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>
                </Grid>
            </CardContent>
                    
                    
                
                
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
