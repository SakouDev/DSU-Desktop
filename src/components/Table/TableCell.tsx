import { useState } from 'react';
import { TableCell, TableRow, IconButton, Button } from '@mui/material'
import { styled } from '@mui/material/styles';
import CircleIcon from '@mui/icons-material/Circle';
import BuildIcon from '@mui/icons-material/Build';
import { green, red, orange, yellow } from '@mui/material/colors';
import { useNavigate } from 'react-router-dom';
import ChairAltIcon from '@mui/icons-material/ChairAlt';
import TableRestaurantIcon from '@mui/icons-material/TableRestaurant';
import CoffeeMakerIcon from '@mui/icons-material/CoffeeMaker';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import RemoveShoppingCartIcon from '@mui/icons-material/RemoveShoppingCart';

export default function TableCellElement(
    {
        TableElementId,
        TableElementName,
        TableElementType,
        TableElementCondition,
        TableElementRepair,
        TableElementHistory,
        TableElementAvaibility,

        ItemCondition,
        setCart,
        cart
    }: any) {
    const StyledTableRow = styled(TableRow)(({ theme }) => ({
        '&:nth-of-type(odd)': {
            backgroundColor: theme.palette.action.hover,
        },
        // hide last border
        '&:last-child td, &:last-child th': {
            border: 0,
        },
    }));

    const navigate = useNavigate()
    const [isClicked, setIsClicked] = useState(false);

    console.log()

    const HandleClick = () => {

        const data = {
            _id: TableElementId,
            name: TableElementName,
            type: TableElementType,
            condition: ItemCondition
        }

        setCart([...cart, data])
        setIsClicked(true)
    }

    function petiteboule() {
        
        if (TableElementRepair) {
            return <BuildIcon sx={{ color: yellow[600], fontSize: 30 }} name="circle" />
        }
        if (!TableElementAvaibility) {
            return <CircleIcon sx={{ color: red[500], fontSize: 30 }} name="circle" />
        }
        else{
            return <CircleIcon sx={{ color: green[500], fontSize: 30 }} name="circle" />
        }

    }


    return (
        <>
            <StyledTableRow key={TableElementId}>
                <TableCell align="center">
                    {TableElementName}
                </TableCell>
                <TableCell align="center">
                    <div style={{ width: 20, height: 20 }}>
                        {
                            TableElementType == "chaise" && <ChairAltIcon /> ||
                            TableElementType == "bureau" && <TableRestaurantIcon /> ||
                            TableElementType == "cafetière" && <CoffeeMakerIcon />
                        }
                    </div>
                    {TableElementType}
                </TableCell>
                <TableCell align="center">
                    {TableElementCondition}
                </TableCell>
                <TableCell align="center">
                    {petiteboule()}
                </TableCell>
                <TableCell align="center">
                    <Button onClick={() => { navigate(`/item/${TableElementId}`) }} variant="contained">Info</Button>
                </TableCell>
                <TableCell align="center">
                    <Button
                        disabled={cart.find(element => TableElementId == element._id)}
                        onClick={HandleClick}
                        variant="contained"
                        color='success'
                    >
                        <AddShoppingCartIcon />
                    </Button>
                </TableCell>
                <TableCell align="center">
                    <Button
                        disabled={cart.find(element => element._id == TableElementId)?false:true}
                        onClick={() => {setCart(cart.filter(element => element._id !== TableElementId))}}
                        variant="contained"
                        color='error'
                    >
                        <RemoveShoppingCartIcon  />
                    </Button>
                </TableCell>
            </StyledTableRow>
        </>
    )
}