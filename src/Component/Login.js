import React from 'react'
import { TextField, Button, Card, CardContent } from '@mui/material'
import { Box } from '@mui/system';
import Center from './Center'
import Typography from '@mui/material/Typography';
import useForm from '../hooks/useForm';
import { api, ENDPOINTS } from '../api';

const getFreshModelObject = () => ({
    email: '',
    password: ''
})
export default function Login() {

    const{ 
        values,
        setValues,
        errors,
        setErrors,
        handleInputChange
    } = useForm(getFreshModelObject);

    const login = e =>{
        e.preventDefault();
        if (validate())
         api(ENDPOINTS.participant).post(values)
        .then(res => console.log(res))
        .catch(err => console.log(err))

    }    
    const validate = () => {
     let temp = {};
     temp.email = (/$^|.+@.+..+/).test(values.email) ? "" : "Email is not valid.";
     temp.password = values.password ? "" : "This field is required.";
     setErrors(temp)
     return Object.values(temp).every(x => x === "");
    }   
    return (
        <Center>
            <Card sx={{ width: 400 }}>
                <CardContent sx= {{textAlign: 'center'}}>
                    <Typography variant="h5" sx = {{ mb: 2 }}>
                        Quiz App
                    </Typography>
                    <Box sx={{
                        '& .MuiTextField-root': {
                            m: 1,
                            width: '90%'
                        },
                    }}>
                        <form noValidate autoComplete='off' onSubmit={login}>
                            <TextField
                                label="Email"
                                name="email"
                                value = {values.email}
                                onChange={handleInputChange}
                                variant="outlined"
                                {   ...(errors.email && {error: true, helperText: errors.email})    } 
                            />
                            <TextField
                                label="Password"
                                name="password"
                                value = {values.password}
                                onChange={handleInputChange}
                                variant="outlined"
                                {   ...(errors.password && {error: true, helperText: errors.password})    } 
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                sx={{ m: 1, width: '90%' }}>start
                            </Button>
                        </form>
                    </Box>

                </CardContent>
            </Card>
        </Center>
    )
}

