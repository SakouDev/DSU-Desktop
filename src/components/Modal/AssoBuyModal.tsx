import { Modal, Card, Button, CardContent, FormControlLabel, MenuItem, Switch, TextField, Grid } from '@mui/material'
import { APIService } from 'API/APIService';
import Loader from 'components/Loader';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

import { conditions } from 'renderer/App'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function AssoBuyModal({ buyModal, setBuyModal, buyState, assoId }) {


  const handleSubmit = (event) => {
    event.preventDefault()

    let DataToSend

    switch (event.target.sub.value) {
      case "true":
        DataToSend = { subscription: buyState == false ? new Date().toLocaleDateString("en") : buyState }
        break;
      default:
        DataToSend = { subscription: false }
        break;
    }

    APIService.put(`associations/${assoId}`, DataToSend)
      .then((res) => {
        console.log(res)
      })
      .catch((error) => {
        console.log(error)
      })

  }

  return (
    <Modal
      open={buyModal}
      onClose={() => setBuyModal(false)}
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
        <form onSubmit={handleSubmit}>
          <TextField
            required
            label="Abonnement"
            name="sub"
            fullWidth
            select
            defaultValue={buyState && "true"}
          >
            <MenuItem value={"true"} >Payé</MenuItem>
            <MenuItem value={"false"} >Non Payé</MenuItem>
          </TextField>
          <Button type='submit'>SUBMIT</Button>
        </form>
      </Card>
    </Modal>
  )
}
