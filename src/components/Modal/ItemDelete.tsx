import { Box, Button, Modal } from '@mui/material'
import { APIService} from 'API/APIService'
import React from 'react'
import { useNavigate } from 'react-router-dom'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ItemDeleteModal({deleteModal, setDeleteModal, id}) {

  const navigate = useNavigate()

  const HandleChange = () => {
    setDeleteModal(false)

    APIService.delete(`items/${id}`)
    .then((res) => {
      toast.success(res.data.message?res.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
      navigate('/table')
    })
    .catch((error) => {
      toast.error(error.response.data.message?error.response.data.message:"Aucune réponse du serveur veuillez le redémarrer.")
    })
    
  }

  return (
    <Modal
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 410,
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 4,
        }}>
          <h2 style={{textAlign:'center', marginBottom:'10px'}}>Supprimer/Archiver le matériel ?</h2>
          <Button
            style={{width : "50%"}}
            onClick={HandleChange} color='primary' size="small">
            Oui
          </Button>

          <Button
            style={{width : "50%"}}
            onClick={() => setDeleteModal(false)} 
            color="error" 
            size="small"
          >
            Non
          </Button>
        </Box>
      </Modal>
  )
}
