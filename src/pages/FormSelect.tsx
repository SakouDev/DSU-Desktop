import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import CreateItem from 'components/Form/Item/CreateItem';

//Images :
import ImgMat from '../../assets/Matériels.png';
import ImgAsso from '../../assets/Associations.png';
import ImgList from '../../assets/Listes de matériels.png';
import ImgUser from '../../assets/Utilisateurs.png';
import ImgSalle from '../../assets/Salles.jpg';

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCookies } from 'react-cookie';

const ImageButton = styled(ButtonBase)(({ theme }) => ({
  position: 'relative',
  height: 200,
  [theme.breakpoints.down('sm')]: {
    width: '100% !important', // Overrides inline-style
    height: 100,
  },
  '&:hover, &.Mui-focusVisible': {
    zIndex: 1,
    '& .MuiImageBackdrop-root': {
      opacity: 0.15,
    },
    '& .MuiImageMarked-root': {
      opacity: 0,
    },
    '& .MuiTypography-root': {
      border: '4px solid currentColor',
    },
  },
}));

const ImageSrc = styled('span')({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundSize: 'cover',
  backgroundPosition: 'center 40%',
});

const Image = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.common.white,
}));

const ImageBackdrop = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundColor: theme.palette.common.black,
  opacity: 0.4,
  transition: theme.transitions.create('opacity'),
}));

const ImageMarked = styled('span')(({ theme }) => ({
  height: 3,
  width: 18,
  backgroundColor: theme.palette.common.white,
  position: 'absolute',
  bottom: -2,
  left: 'calc(50% - 9px)',
  transition: theme.transitions.create('opacity'),
}));

export default function ButtonBases() {
  
  const [select, setSelect] = useState("true");
  
  const [cookies, setCookie, removeCookie] = useCookies(['Access']);


  //TO DO BE SUPERADMIN FOR USER
  const images = [
    {
      show : false,
      url: ImgMat,
      title: 'Matériel',
      width: '33%',
      height: '49%',
      function: () => { setSelect("Matériel") },
      link : '/form/material'
    },
    {
      show : false,
      url: ImgAsso,
      title: 'Associations',
      width: '33%',
      height: '49%',
      function: () => { setSelect("Associations") },
      link : '/form/association'
    },
    {
      show : false,
      url: ImgList,
      title: 'Types de Matériel',
      width: '33%',
      height: '49%',
      function: () => { setSelect("Types") },
      link : '/form/type'
    },
    {
      show : false,
      url: ImgSalle,
      title: 'Salles',
      width: '33%',
      height: '49%',
      function: () => { setSelect("Salles") },
      link : '/form/room'
    },
    {
      show : true,
      url: ImgUser,
      title: 'Utilisateurs',
      width: '33%',
      height: '49%',
      function: () => { setSelect("Utilisateurs") },
      link : '/form/user'
    },
  ];

  return (
    <>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', minWidth: 300, width: '100%', height:'85vh' }}>
          {images.map((image) => {

            if(!cookies.Access.admin && image.show){
              return
            }

            return (
              <ImageButton
                  focusRipple
                  key={image.title}
                  style={{
                    width: image.width,
                    height: image.height,
                  }}
                  onClick={image.function}
                >
                  <Link
                    to={image.link}
                  >
                    <ImageSrc style={{ backgroundImage: `url(${image.url})` }} />
                    <ImageBackdrop className="MuiImageBackdrop-root" />
                    <Image>
                      <Typography
                        component="span"
                        variant="subtitle1"
                        color="inherit"
                        sx={{
                          position: 'relative',
                          p: 4,
                          pt: 2,
                          pb: (theme) => `calc(${theme.spacing(1)} + 6px)`,
                          fontSize : 30
                        }}
                      >
                        {image.title}
                        <ImageMarked className="MuiImageMarked-root" />
                      </Typography>
                    </Image>
                  </Link>
                </ImageButton>
              );
          })}
        </Box>
    
    </>
  );
}
