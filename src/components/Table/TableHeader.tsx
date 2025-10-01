import { TableHead, TableCell, TableRow, TextField } from '@mui/material';
import Loader from 'components/Loader';
import { useEffect, useState } from 'react';
export default function TableHeader({props,setSearchTerm}:any){

  
  const [headerData, setHeaderData] = useState(null)

  
  useEffect(() => {
    setHeaderData(props)
  }, [])
  
  if (headerData == null) return <Loader /> 

  return (
      <TableHead>
          <TableRow style={{backgroundColor:'#1976d2'}}>
              <TableCell align="center"> {headerData.option1} </TableCell>
              <TableCell align="center"> {headerData.option2} </TableCell>
              <TableCell align="center"> {headerData.option3} </TableCell>
              <TableCell align="center"> {headerData.option4} </TableCell>
              <TableCell></TableCell>
              <TableCell align="center"> Ajouter </TableCell>
              <TableCell align="center"> Supprimer </TableCell>
          </TableRow>
      </TableHead>
  )
}