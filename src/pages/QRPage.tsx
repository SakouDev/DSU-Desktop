import { Autocomplete, Button, Card, CardContent, TextField } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import QRCode from 'react-qr-code'
import html2canvas from 'html2canvas'
import downloadjs from 'downloadjs'
import React, { useEffect, useState } from 'react'
import './styles/QRPage.css'

export default function QRPage() {

    const [data, setData] = useState([])
    const [item, setItem] = useState(null)

    useEffect(() => {
      APIService.get('items')
      .then((element) => {
        setData(element.data)
      })
      .catch((error) => {
        console.log(error)
      })
    },[])

    const HandleClick = () => {
      html2canvas(document.querySelector('#capture')! as HTMLElement, {useCORS : true})
      .then((canvas) => {
          downloadjs(canvas.toDataURL(), `QR_${item.name}.png`, 'image/png')
      })
    }

    if(data.length == 0) return <Loader/>

  return (
    <Card>
      <CardContent>
        <Autocomplete 
          onChange={(event, value) => setItem(value)}
          getOptionLabel={(option:any) => {return option.name}} 
          groupBy={(option) => option.name.toUpperCase().charAt(0)}
          options={data}
          sx={{ width: 300 }}
          style={{margin: 'auto'}}
          renderInput={(params) => <TextField {...params} label="Matériels :" variant="outlined" />}
        />
      </CardContent>
      {item &&
      <>
        <CardContent id={"QRDiv"}>
          <div id='capture'>
            <QRCode value={`{"ItemIdDSU" : "${item._id}"}`} />
            <h2>{item._id}</h2>
          </div>
        </CardContent>
        <CardContent>
          <Button onClick={HandleClick} variant='contained'>Télécharger</Button>
        </CardContent>
        </>
      }    
    </Card>
  )
}
