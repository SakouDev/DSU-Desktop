import { Autocomplete, Button, Card, CardActions, CardContent, Checkbox, Chip, Grid, TextField } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import React, { useEffect, useState } from 'react'
import './styles/AssociationDetailsStyle.css'
import { useNavigate } from 'react-router-dom'
import AssoBuyModal from 'components/Modal/AssoBuyModal'
import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar } from 'recharts';
import { month } from './Statistique'


export default function AssociationDetails({ cookies }) {

  const navigate = useNavigate()
  const [data, setData] = useState([])
  const [association, setAssociation] = useState(null)

  const [bool1, setBool1] = useState(false)
  const [bool2, setBool2] = useState(false)
  const [checkedList, setCheckedList] = useState([])
  const [dataToSend, setDataToSend] = useState([])
  const [buyModal, setBuyModal] = useState(false);

  const fixedOptions = [];
  const [value, setValue] = useState([...fixedOptions]);
  const [statData, setStatData] = useState([]);

  const [monthSelected, setMonthSelected] = React.useState([]);

  useEffect(() => {
    if (data.length == 0) {
      APIService.get(`/associations`)
        .then((res) => {
          setData(res.data)
        })
        .catch((error) => {
          console.log(error)
        })
    }
  }, [data])

  function requestStats(DataToSend) {
    APIService.post(`stats/${association._id}`, DataToSend)
      .then((res) => {
        setStatData(res.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  function handleMonth(value) {
    setMonthSelected([
      ...fixedOptions,
      ...value.filter((option) => fixedOptions.indexOf(option) === -1),
    ]);

    const FilteredMonth: any = value.map((month) => {
      return month.value
    })

    const DataToSend = {
      monthFilters: FilteredMonth
    }

    requestStats(DataToSend)
  }


  useEffect(() => {
    if (association != null) {
      requestStats({ monthFilters: [] })
    }
  }, [association])

  const HandleOneAssociation = (value) => {
    if (value != null) {
      APIService.get(`associations/${value._id}`)
        .then((res) => {
          setAssociation(res.data)
          console.log(res.data)
        })
        .catch((error) => {
          console.log(error)
        })
      setBool1(false)
      setBool2(false)
      setCheckedList([])
      setDataToSend([])
    } else {
      setAssociation(null)
      setBool1(false)
      setBool2(false)
      setCheckedList([])
      setDataToSend([])
    }
  }

  const FormatDataToSend = (event) => {
    const { name } = event.target

    const FormattedData = {
      itemList: dataToSend,
      userId: cookies.Access.userId,
      associationId: association._id
    }

    console.log(FormattedData)

    APIService.post(`bookingitems/${name}`, FormattedData)
      .then((res) => {
        console.log(res)
        HandleOneAssociation(association)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  console.log(checkedList)

  if (data.length == 0) return <Loader />

  return (
    <>
      <Card>
        <CardContent>
          <Autocomplete
            onChange={(event, value) => HandleOneAssociation(value)}
            getOptionLabel={(option: any) => { return option.name }}
            groupBy={(option) => option.name.toUpperCase().charAt(0)}
            options={data}
            sx={{ width: 300 }}
            style={{ margin: 'auto' }}
            renderInput={(params) => <TextField {...params} label="Association :" variant="outlined" />}
          />
        </CardContent>
        {association &&
          <>
            <CardContent id={"TitleDiv"}>
              <h1>{association.name}</h1>
            </CardContent>
            <CardContent id={"InfoDiv"}>
              <p>Référent : {association.manager}</p>
              <p>Adresse : {association.address}</p>
              <p>Téléphone : {association.phone}</p>
              <p>Email : {association.mail}</p>
              <p>Abonnement : {association.subscription}</p>
            </CardContent>

            <CardContent id='MapCardContainer'>
              <Grid id='MapGridContainer' container spacing={2}>
                <h3 className='GridTitle'>Réservation en cours :</h3>
                {association.bookings.length > 0 ?
                  association.bookings.map((item: any, i: any) => {
                    return (
                      <Grid key={i} item xs={3}>
                        <Card id='MapCardItem'>
                          <CardContent>
                            <h4>{item.name}</h4>
                            <h4>({item.type})</h4>
                          </CardContent>
                          <CardActions style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
                            <Checkbox checked={checkedList.find(element => element == item._id) ? true : false} name={item._id} disabled={bool2} onChange={(e) => {
                              if (e.target.checked) {
                                setBool1(true)
                                setDataToSend([...dataToSend, { id: item._id, condition: item.condition }])
                                setCheckedList([...checkedList, e.target.name])
                              } else {
                                setDataToSend(dataToSend.filter(element => element.id != item._id))
                                setCheckedList(checkedList.filter(element => element != e.target.name))
                                if (checkedList.length == 1) {
                                  setBool1(false)
                                }
                              }
                            }}
                            />
                            <Button variant='contained' onClick={() => {
                              navigate(`/item/${item._id}`)
                            }}>Détails</Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    )
                  })
                  :
                  <h2 className='GridTitle'>Aucun</h2>
                }
              </Grid>
              <Grid id='MapGridContainer' container spacing={2}>
                <h3 className='GridTitle'>Emprunt en cours :</h3>
                {association.items.length > 0 ?
                  association.items.map((item: any, i: any) => {
                    return (
                      <Grid key={i} item xs={3}>
                        <Card id='MapCardItem'>
                          <CardContent>
                            <h4>{item.name}</h4>
                            <h4>({item.type})</h4>
                          </CardContent>
                          <CardActions>
                            <Checkbox checked={checkedList.find(element => element == item._id) ? true : false} disabled={bool1} name={item._id} value={item._id} onChange={(e) => {
                              if (e.target.checked) {
                                setBool2(true)
                                setDataToSend([...dataToSend, { id: item._id, condition: item.condition }])
                                setCheckedList([...checkedList, e.target.name])
                              } else {
                                setDataToSend(dataToSend.filter(element => element.id != item._id))
                                setCheckedList(checkedList.filter(element => element != e.target.name))
                                if (setCheckedList.length == 1) {
                                  setBool2(false)
                                }
                              }
                            }} />
                            <Button variant='contained' onClick={() => { navigate(`/item/${item._id}`) }}>Détails</Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    )
                  })
                  :
                  <h2 className='GridTitle'>Aucun</h2>
                }
              </Grid>
            </CardContent>
            <CardActions style={{ backgroundColor: '#D8D8D8' }}>
              <Button onClick={() => { setBuyModal(true) }} name='buy' fullWidth variant='contained' color='success'>Abonnement</Button>
              <Button disabled={bool2} onClick={FormatDataToSend} name='cancel' fullWidth variant='contained' color='error'>Annulation</Button>
              <Button disabled={bool2} onClick={FormatDataToSend} name='borrow' fullWidth variant='contained' color='primary'>Emprunt</Button>
              <Button disabled={bool1} onClick={FormatDataToSend} name='return' fullWidth variant='contained' color='secondary'>Retour</Button>
            </CardActions>

            <AssoBuyModal setBuyModal={setBuyModal} buyModal={buyModal} buyState={association.subscription} assoId={association._id} />
          </>
        }
      </Card>
      <br />
      {association != null &&
        <Card>
          <CardContent>
            <h1>Statistique de l'association</h1>
          </CardContent>
          <CardContent style={{ height: '70vh', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={value.length > 0 ? value : statData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value, name: any, props) => {

                  if (name === 'reservation') {
                    name = 'réservation'
                  }

                  const newName = name.charAt(0).toUpperCase() + name.slice(1);
                  return [value, newName]
                }} />
                <Bar dataKey="reservation" fill='rgb(200,100,150)' />
                <Bar dataKey="emprunt" fill="#8884d8" />
                <Bar dataKey="rendu" fill="#82ca9d" />
                <Bar dataKey="refus" fill="red" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
          <CardActions>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Autocomplete
                  multiple
                  value={value}
                  onChange={(event, newValue) => {
                    setValue([
                      ...newValue.filter((option) => fixedOptions.indexOf(option) === -1),
                    ]);
                  }}
                  options={statData}
                  getOptionLabel={(option) => option.name}
                  renderTags={(tagValue, getTagProps) =>
                    tagValue.map((option, index) => (
                      <Chip
                        label={option.name}
                        {...getTagProps({ index })}
                        disabled={fixedOptions.indexOf(option) !== -1}
                      />
                    ))
                  }
                  renderInput={(params) => (
                    <TextField {...params} label="Filtre par matériel" />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Autocomplete
                  multiple
                  value={monthSelected}
                  onChange={(event, value) => {
                    handleMonth(value)
                  }}
                  options={month}
                  getOptionLabel={(option) => option.name}
                  renderTags={(tagValue, getTagProps) =>
                    tagValue.map((option, index) => (
                      <Chip
                        label={option.name}
                        {...getTagProps({ index })}
                        disabled={fixedOptions.indexOf(option) !== -1}
                      />
                    ))
                  }
                  renderInput={(params) => (
                    <TextField {...params} label="Filtre par mois" />
                  )}
                />
              </Grid>
            </Grid>
          </CardActions>
        </Card>
      }
      <br />
    </>
  )
}