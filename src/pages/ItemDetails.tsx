import { Box, Button, Card, CardActions, CardContent, Grid, Modal, Typography } from '@mui/material'
import { APIService } from 'API/APIService'
import Loader from 'components/Loader'
import ItemDeleteModal from 'components/Modal/ItemDelete'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ItemUpdateModal from 'components/Modal/ItemUpdate'
import ItemBorrowModal from 'components/Modal/ItemBook'
import ItemReturnModal from 'components/Modal/ItemReturn'
import dayjs from 'dayjs'
import './styles/ItemDetailsStyle.css'
import QRCodeModal from 'components/Modal/QRModal'
import { useCookies } from 'react-cookie'
import { conditionNumberToString } from 'renderer/App'

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export default function ItemDetails({ userId }) {
  const { id } = useParams<{ id: string }>()
  const [cookies, setCookie, removeCookie] = useCookies(['Access']);

  const [item, setItem] = useState<any>(null)
  const [deleteModal, setDeleteModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [borrowModal, setBorrowModal] = useState(false);
  const [returnModal, setReturnModal] = useState(false);
  const [QRModal, setQRModal] = useState(false);

  const [numberOfHistory, setNumberOfHistory] = useState(1)

  console.log(numberOfHistory)

  useEffect(() => {
    APIService.get(`items/${id}`)
      .then((response) => {
        setItem(response.data)
        setItem((item: any) => { return { ...item, history: item.history.reverse() } })
      })
      .catch((error) => {
        console.log(error)
      })
  }, [])

  console.log(item)

  const handleCancel = (idCancel, AssoId) => {

    const DataToSend = {
      historyId: idCancel,
      userId: cookies.Access.userId,
      associationId: AssoId
    }

    APIService.post(`bookingitems/historyCancel`, DataToSend)
      .then((res) => {
        toast.success(res.data.message ? res.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
      })
      .catch((error) => {
        toast.error(error.response.data.message ? error.response.data.message : "Aucune réponse du serveur veuillez le redémarrer.")
      })

  }


  if (item === null) return <Loader />

  return (

    <>

      <Card>
        <CardContent id='CardTitle'>
          <h1>{item.name}</h1>
          <h4>{item.type}</h4>
          <div>
            <p>Identifiant Unique : {item._id}</p>
            {item.repair && <p>En réparation</p>}
          </div>
        </CardContent>

        <CardContent id='CardContainer'>
          <CardContent id='CardContainerTitle'>
            <h1>Historique :</h1>
          </CardContent>
          <CardContent id='MapContainer'>
            {item.history.slice(0, numberOfHistory).map((history: any, i: number) => {
              return (

                // {/* <li>Annulé par {history.returnUser} le {dayjs(history.returnDate).format("DD/MM/YYYY")}</li> */}
                (history.borrowDate == null && history.returnDate != null)
                  ?
                  <Card>
                    <CardContent>
                      <Grid item xs={12}>
                        <Card>
                          <CardContent id='History'>
                            <h2>Annulé par {history.returnUser} le {dayjs(history.returnDate).format("DD/MM/YYYY")}</h2>
                          </CardContent>
                        </Card>
                      </Grid>
                    </CardContent>
                  </Card>
                  :
                  <Card className='CardChild'>
                    <CardContent>
                      <Grid
                        alignItems="center"
                        justifyContent="center"
                        container
                        spacing={2}
                      >

                        <>
                          <Grid item xs={4}>
                            <Card id='History'>
                              <CardContent id='CardTitleHistory'>
                                <h2>Réservation</h2>
                              </CardContent>
                              <CardContent>
                                <ul>
                                  <li>Réservé le : {dayjs(history.requestDate).format("DD/MM/YYYY")}</li>
                                  <li>Réservé par : {history.requestUser}</li>
                                  <li>
                                    Du : {dayjs(history.plannedBorrowDate).format("DD/MM/YYYY")}
                                    &nbsp;au {dayjs(history.plannedReturnDate).format("DD/MM/YYYY")}
                                  </li>
                                </ul>
                              </CardContent>
                            </Card>
                          </Grid>
                          <Grid item xs={4}>
                            <Card id='Emprunt'>
                              <CardContent id='CardTitleEmprunt'>
                                <h2>Sortie</h2>
                              </CardContent>
                              <CardContent>
                                <ul>
                                  <li>Emprunté le : {history.borrowDate ? dayjs(history.borrowDate).format("DD/MM/YYYY") : <span style={{ color: 'orange' }}>En attente</span>}</li>
                                  <li>Délivré par : {history.borrowUser ? history.borrowUser : <span style={{ color: 'orange' }}>En attente</span>}</li>
                                  <li>Etat à l'emprunt : {history.borrowCondition ? conditionNumberToString(history.borrowCondition) : <span style={{ color: 'orange' }}>En attente</span>}</li>
                                </ul>
                              </CardContent>
                            </Card>
                          </Grid>
                          <Grid item xs={4}>
                            <Card id='Rendu'>
                              <CardContent id='CardTitleRendu'>
                                <h2>Retour</h2>
                              </CardContent>
                              <CardContent>
                                <ul>
                                  <li>Rendu le : {
                                    history.returnDate ? dayjs(history.returnDate).format("DD/MM/YYYY") : <span style={{ color: 'orange' }}>En attente</span>
                                  }</li>
                                  <li>Réceptionné par : {
                                    history.returnUser ? history.returnUser : <span style={{ color: 'orange' }}>En attente</span>
                                  }</li>
                                  <li>Etat à la réception : {
                                    history.returnCondition ? conditionNumberToString(history.returnCondition) : <span style={{ color: 'orange' }}>En attente</span>
                                  }</li>
                                </ul>
                              </CardContent>
                            </Card>
                          </Grid>
                          <Grid item xs={4}>
                            <Typography variant='h4'>
                              {i + 1}
                            </Typography>
                          </Grid>
                          <Grid item xs={4}>
                            <Card>
                              <CardContent>
                                <h2>Association : {history.association}</h2>
                              </CardContent>
                            </Card>
                          </Grid>
                          <Grid item xs={4}>
                            <Button
                              fullWidth
                              onClick={() => { handleCancel(history._id, history.associationId) }}
                            >
                              Annulation
                            </Button>
                          </Grid>
                        </>
                      </Grid>
                    </CardContent>

                  </Card>

              )
            })}

            {(item.history.length > 1) &&

              <Button className='ButtonShowMore' onClick={() => {
                setNumberOfHistory((number) => number + 5)
              }}>
                Voir plus
              </Button>
            }

          </CardContent>
        </CardContent>

        <CardActions id='ButtonContainer'>
          <Button className='Button' variant='contained' onClick={() => setQRModal(true)} color='secondary' size="small">QR</Button>
          <Button className='Button' variant='contained' onClick={() => setBorrowModal(true)} color='success' size="small">Réservation</Button>
          <Button className='Button' variant='contained' onClick={() => setReturnModal(true)} color='warning' size="small">Rendu</Button>
          <Button className='Button' onClick={() => setUpdateModal(true)} color='primary' size="small">Modifier</Button>
          <Button className='Button' onClick={() => setDeleteModal(true)} color='error' size="small">Supprimer/Archiver</Button>
        </CardActions>
      </Card>

      <ItemDeleteModal deleteModal={deleteModal} setDeleteModal={setDeleteModal} id={id} />
      <ItemUpdateModal updateModal={updateModal} setUpdateModal={setUpdateModal} item={item} />
      <ItemBorrowModal borrowModal={borrowModal} setBorrowModal={setBorrowModal} id={id} userId={userId} cookies={cookies} />
      <ItemReturnModal returnModal={returnModal} setReturnModal={setReturnModal} id={id} cookies={cookies} />
      <QRCodeModal QRModal={QRModal} setQRModal={setQRModal} id={id} name={item.name} />
    </>
  )
}