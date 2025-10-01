import React, { useState, useEffect } from 'react'
import Tables from '../components/Table/Table'
import { APIService } from "../API/APIService"
import CircularProgress from '@mui/material/CircularProgress'
import Loader from 'components/Loader'
import { Button, Grid } from '@mui/material'

import { DateRange } from 'react-date-range'
import { addDays } from 'date-fns'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import * as rdrLocales from 'react-date-range/dist/locale'

export default function ItemsTable({ setCart, cart, setCartDate }) {

  const [items, setItems] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submit, setSubmit] = useState(false)
  const [range, setRange] = useState({
    selection1: {
      startDate: new Date,
      endDate: addDays(new Date(), 1),
      key: 'selection1'
    }
  })

  useEffect(() => {
    const DataToSend = {
      startDate: range.selection1.startDate,
      endDate: range.selection1.endDate,
    }
    setCartDate(range.selection1)
    setCart([])

    setTimeout(() => {
      APIService.post('bookingitems/table', DataToSend)
        .then((response) => {
          setItems(response.data)
          setLoading(false)
        })
        .catch((error) => {
          console.log(error)
        })
    }, 500)
  }, [submit])

  const HeaderData =
  {
    option1: "Nom",
    option2: "Type",
    option3: "Etat",
    option4: "Disponibilité"
  }

  if (loading) return <Loader />

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={3} container justifyContent={'center'} alignItems={'center'}>
          <div style={{display:'flex', flexDirection:'column', justifyContent:'center'}}>
            <DateRange
              onChange={item => setRange({ ...range, ...item })}
              editableDateInputs={true}
              moveRangeOnFirstSelection={false}
              ranges={[range.selection1]}
              months={1}
              direction="horizontal"
              className="calendarElement"
              locale={rdrLocales.fr}
            />
            <Button variant='contained' onClick={() => setSubmit(!submit)}>Envoyer</Button>
          </div>
        </Grid>
        <Grid item xs={9}>
          <Tables data={items} headerData={HeaderData} setCart={setCart} cart={cart} />
        </Grid>
      </Grid>

    </>
  )
}
