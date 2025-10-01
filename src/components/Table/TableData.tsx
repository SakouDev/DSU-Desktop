import TableCellElement from "./TableCell";
import { TableBody } from '@mui/material'
import { useState, useEffect } from "react";
import { conditionNumberToString } from "renderer/App";

export default function ITAccountTableBody({props, rowsPerPage, page, searchTerm, setCart, cart} : any )
{
    const filteredData = props.data.filter((val:any) => {
        return (
            val.type?.toString().toLowerCase().includes(searchTerm?.toString().toLowerCase()) ||
            val.name?.toString().toLowerCase().includes(searchTerm?.toString().toLowerCase())
        )
    })
    return(
        <TableBody>
            {(rowsPerPage > 0
            ? filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            : filteredData).map((data:any, i:any) => {
                return(
                    <TableCellElement
                        setCart={setCart}
                        cart={cart}
                        ItemCondition = {data.condition}

                        key={i}
                        TableElementId = {data._id}
                        TableElementName = {data.name}
                        TableElementType = {data.type.toUpperCase()}
                        TableElementCondition = {conditionNumberToString(data.condition)}
                        TableElementRepair = {data.repair}
                        TableElementAvaibility = {data.available}
                    /> 
                )
            })}
        </TableBody>
    )
}