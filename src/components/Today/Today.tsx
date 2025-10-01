import { Button, Card, CardActions, CardContent, Grid, Typography } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Today() {

  const navigate = useNavigate()
  const [data, setData] = useState(null)

  useEffect(() => {
    APIService.get('bookingitems/today')
      .then((res) => {
        setData(res.data)
        console.log(res.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }, [])

  console.log(data)

  if (data == null) return <Loader />

  return (
    <Card sx={{ flex: 1 }}>
      <Grid container spacing={2}>

        <Grid item xs={6}>
          <CardContent>
            <Typography variant='h4'>Sortie</Typography>
            {
              data.borrow.length > 0 ?
                <Grid container spacing={2}>
                  {data.borrow.map((element) => (
                    <Grid item xs={4}>
                      <Card>
                        <CardContent>
                          <Typography style={{ width: '100%', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }} variant='h6'>{element.association}</Typography>
                        </CardContent>
                        <CardContent>
                          <p>Nombre : {element.data.length}</p>
                        </CardContent>
                        <CardActions>
                          <Button onClick={() => navigate('/')}>Voir matériel</Button>
                        </CardActions>
                      </Card>
                    </Grid>
                  ))
                  }
                </Grid>
                :
                <CardContent>
                  <Typography style={{ width: '100%', textAlign: 'center' }} variant='h6'>
                    Aucune sortie
                  </Typography>
                </CardContent>
            }
          </CardContent>
        </Grid>
        <Grid item xs={6}>
          <CardContent>
            <Typography variant='h4'>Retour</Typography>
            {
              data.return.length > 0 ?
                <Grid container spacing={2}>
                  {data.return.map((element) => (
                    <Grid item xs={4}>
                      <Card>
                        <CardContent>
                          <Typography variant='h6'>{element.association}</Typography>
                        </CardContent>
                        <CardContent>
                          <p>Nombre : {element.data.length}</p>
                        </CardContent>
                        <CardActions>
                          <Button onClick={() => navigate('/')}>Voir matériel</Button>
                        </CardActions>
                      </Card>
                    </Grid>
                  ))
                  }
                </Grid>
                :
                <CardContent>
                  <Typography style={{ width: '100%', textAlign: 'center' }} variant='h6'>
                    Aucun retour
                  </Typography>
                </CardContent>
            }
          </CardContent>
        </Grid>
      </Grid>
    </Card>
  )
}
