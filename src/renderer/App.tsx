import { AppBar, Box, CssBaseline, Divider, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import ItemsTable from 'pages/ItemsTable';
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import LogoutIcon from '@mui/icons-material/Logout';
import PeopleIcon from '@mui/icons-material/People';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import SensorDoorIcon from '@mui/icons-material/SensorDoor';
import './App.css';
import ItemDetails from 'pages/ItemDetails';
import Form from 'pages/FormSelect';
import Login from 'pages/Login';
import { useCookies } from 'react-cookie';
import Cart from 'pages/Cart';

import icon from '../../assets/icon.png'
import OneForm from 'pages/Forms';
import AssociationDetails from 'pages/AssociationDetails';
import QRPage from 'pages/QRPage';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { ToastContainer } from 'react-toastify';
import Home from 'pages/Home';
import ForgottenPassword from 'pages/ForgotPassword';
import NotFound from 'pages/NotFound';
import Statistique from 'pages/Statistique';
import ResetPassword from 'pages/ResetPassword';
import RoomTable from 'pages/RoomTable';

const drawerWidth = 240;

export const conditions = [
    { name: 'Très bon', value: 5 },
    { name: 'Bon', value: 4 },
    { name: 'Correct', value: 3 },
    { name: 'Mauvais', value: 2 },
    { name: 'Très mauvais', value: 1 },
];

const ConditionMap = new Map()
ConditionMap.set(1, 'Très mauvais')
ConditionMap.set(2, 'Mauvais')
ConditionMap.set(3, 'Correct')
ConditionMap.set(4, 'Bon')
ConditionMap.set(5, 'Très bon')

export const conditionNumberToString = (number: number): string => {
    return ConditionMap.get(number)
}

export const roomStatuses = [
    { value: 1, name: 'OPTION' },
    { value: 2, name: "ENVOI CONVENTION A L'ADJOINT" },
    { value: 3, name: "ENVOI CONVENTION A L'ASSOC" },
    { value: 4, name: 'CONFIRMEE' },
    { value: 5, name: 'ANNULEE' },
    { value: 6, name: 'PAS VENU' },
    { value: 7, name: 'DSU' },
];

const RoomStatusMap = new Map()
RoomStatusMap.set(1, 'OPTION')
RoomStatusMap.set(2, "ENVOI CONVENTION A L'ADJOINT")
RoomStatusMap.set(3, "ENVOI CONVENTION A L'ASSOC")
RoomStatusMap.set(4, 'CONFIRMEE')
RoomStatusMap.set(5, 'ANNULEE')
RoomStatusMap.set(6, 'PAS VENU')
RoomStatusMap.set(7, 'DSU')

export const statusNumberToString = (number: number): string => {
    return RoomStatusMap.get(number)
}

export default function App() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [cookies, setCookie, removeCookie] = useCookies(['Access']);
    const [cart, setCart] = useState([])
    const [cartDate, setCartDate] = useState({})
    const [count, setCount] = useState({})
    const [title, setTitle] = useState("Accueil");
    const isLogged = !!cookies.Access

    const MenuData = [
        { name: "Aujourd'hui", link: "/home", icon: <MenuBookIcon />, function: () => { setTitle("Aujourd'hui") } },
        { name: "Matériel", link: "/table", icon: <MenuIcon color='primary' />, function: () => { setTitle("Matériel") } },
        { name: "Salle", link: "/room", icon: <SensorDoorIcon color='secondary' />, function: () => setTitle("Salle") },
        { name: "Association", link: "/association", icon: <PeopleIcon color='success' />, function: () => setTitle("Association") },
    ]
    const SubMenuData = [
        { name: "Formulaire", link: "/form", icon: <FormatListBulletedIcon />, function: () => { setTitle("Formulaire") } },
        { name: "Statistique", link: "/stats", icon: <QueryStatsIcon color='primary' />, function: () => setTitle("Statistique") },
        { name: "QRCode", link: "/qr", icon: <QrCode2Icon color='secondary' />, function: () => setTitle("QRCode") },
        { name: "Panier", link: "/cart", icon: <ShoppingCartIcon color='success' />, function: () => setTitle("Panier") },
        { name: "Déconnexion", link: "/", icon: <LogoutIcon color='error' />, function: () => removeCookie('Access') }
    ]

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    // {value.name == 'Déconnexion' && <Divider />}
    const drawer = (
        <div style={{
            display: 'flex',
            flexFlow: 'column',
            height: '100vh',
        }}>
            <img src={icon} alt='logo' className='logo' />
            <List style={{
                flexGrow: 1
            }}>
                <>
                    {MenuData.map((value, i) => (
                        <Link key={i} onClick={value.function} to={value.link} style={{ textDecoration: "unset", color: 'black' }}>
                            {/*  */}
                            <ListItem key={value.name} >
                                <ListItemButton>
                                    <ListItemIcon  >
                                        {value.icon}
                                    </ListItemIcon>
                                    <ListItemText primary={value.name} />
                                </ListItemButton>
                            </ListItem>
                        </Link>
                    ))}
                    <Divider />
                    {SubMenuData.map((value, i) => (
                        <>
                            <Link key={i} className='LinkContainer' onClick={value.function} to={value.link} style={{ textDecoration: "unset", color: 'black' }}>
                                <ListItem key={value.name} >
                                    <ListItemButton>
                                        <ListItemIcon  >
                                            {value.icon}
                                        </ListItemIcon>
                                        <ListItemText primary={value.name} />
                                    </ListItemButton>
                                </ListItem>
                            </Link>
                            {value.name == "Panier" && <Divider />}
                        </>
                    ))}
                </>
            </List>
        </div>
    );

    console.log(cookies)

    return (

        <Router>
            <Box sx={{ display: 'flex' }}>
                <CssBaseline />
                {isLogged &&
                    <>
                        <AppBar
                            position="fixed"
                            sx={{
                                width: { sm: `calc(100% - ${drawerWidth}px)` },
                                ml: { sm: `${drawerWidth}px` },
                            }}
                        >
                            <Toolbar>
                                <IconButton
                                    color="inherit"
                                    aria-label="open drawer"
                                    edge="start"
                                    onClick={handleDrawerToggle}
                                    sx={{ mr: 2, display: { sm: 'none' } }}
                                >
                                    <MenuIcon />
                                </IconButton>
                                <Typography variant="h6" noWrap component="div">
                                    {title}
                                </Typography>
                            </Toolbar>
                        </AppBar>
                        <Box
                            component="nav"
                            sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
                            aria-label="mailbox folders"
                        >
                            <Drawer
                                variant="temporary"
                                open={mobileOpen}
                                onClose={handleDrawerToggle}
                                ModalProps={{
                                    keepMounted: true,
                                }}
                                sx={{
                                    display: { xs: 'block', sm: 'none' },
                                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                                }}
                            >
                                {drawer}
                            </Drawer>
                            <Drawer
                                variant="permanent"
                                sx={{
                                    display: { xs: 'none', sm: 'block' },
                                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                                }}
                                open
                            >
                                {drawer}
                            </Drawer>
                        </Box>
                    </>
                }
                <Box
                    component="main"
                    sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` }, backgroundColor: '#f5f5f5', minHeight: '100vh' }}
                >
                    <>
                        <Toolbar />
                        {!isLogged
                            ?
                            <Routes>
                                <Route path="/" element={<Login setCookie={setCookie} />} />
                                <Route path="/forgottenpassword" element={<ForgottenPassword />} />
                                <Route path="/resetpassword" element={<ResetPassword />} />
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                            :
                            <Routes>
                                <Route path="/home" element={<Home />} />
                                <Route path="/table" element={<ItemsTable setCart={setCart} cart={cart} setCartDate={setCartDate} />} />
                                <Route path="/form" element={<Form />} />
                                <Route path="/form/:arg" element={<OneForm />} />
                                <Route path="/item/:id" element={<ItemDetails userId={cookies.Access.userId} />} />
                                <Route path="/cart" element={<Cart setCart={setCart} cart={cart} userId={cookies.Access.userId} cartDate={cartDate} />} />
                                <Route path="/association" element={<AssociationDetails cookies={cookies} />} />
                                <Route path="/qr" element={<QRPage />} />
                                <Route path="/stats" element={<Statistique />} />
                                <Route path="/room" element={<RoomTable />} />
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        }
                    </>
                    <ToastContainer />
                </Box>
            </Box>
        </Router>
    );
}
