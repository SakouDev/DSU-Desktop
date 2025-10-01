import React from 'react'
import { Button } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom';
import FormAsso from 'components/Form/Association/FormAsso';
import FormItem from 'components/Form/Item/FormItem';
import FormType from 'components/Form/Type/FormType';
import FormUser from 'components/Form/User/FormUser';
import FormRoom from 'components/Form/Room/FormRoom';

export default function OneForm() {
    const navigate = useNavigate();
    const { arg } = useParams();


    return (
        <>
            {arg === 'user' &&
                <FormUser />
            }
            {arg === 'association' &&
                <FormAsso />
            }
            {arg === 'type' &&
                <FormType />
            }
            {arg === 'material' &&
                <FormItem />
            }
            {arg === 'room' &&
                <FormRoom />
            }

            <Button
                color='error'
                style={{
                    position: 'absolute',
                    marginLeft: "auto",
                    marginRight: "auto",
                    bottom: 20,
                    right: 20,
                    textAlign: "center"
                }}
                onClick={() => {
                    navigate(-1)
                }}
                variant="contained"
            >
                Retour au menu
            </Button>
        </>
    )
}
