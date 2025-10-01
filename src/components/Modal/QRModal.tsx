import { Modal, Card, Button, CardContent } from '@mui/material'
import QRCode from 'react-qr-code';
import html2canvas from 'html2canvas'
import downloadjs from 'downloadjs'

export default function QRCodeModal({QRModal, setQRModal, id, name}) {

    const HandleClick = () => {
        html2canvas(document.querySelector('#capture')! as HTMLElement, {useCORS : true})
        .then((canvas) => {
            downloadjs(canvas.toDataURL(), `QR_${name}.png`, 'image/png')
        })
    }

  return (
    <Modal
        open={QRModal}
        onClose={() => setQRModal(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
    >
        <Card sx={{
            position: 'absolute' as 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 500,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            display:'flex',
            flexDirection:'column',
            justifyContent:'center'
        }}>      

            <CardContent>
                <div id='capture'>
                    <QRCode value={`{"ItemId" : ${id}}`} />
                    <h2>{id}</h2>
                </div>
            </CardContent>
            
            <CardContent>
                <Button onClick={HandleClick} variant='contained'>Télécharger</Button>
            </CardContent>
        </Card>
    </Modal>
  )
}
