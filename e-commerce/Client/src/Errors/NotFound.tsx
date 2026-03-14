import { Button, Card, Container, Divider, Typography } from '@mui/material'
import { NavLink } from 'react-router'


function NotFound() {
    return (
        <Container component={Card} sx={{ p: 3 }}>
            <Typography variant='h5' gutterBottom>Not Found</Typography>
            <Divider />
            <Button variant='contained' component={NavLink} to="/catalog" sx={{m:4}}>Continue Shopping </Button>
        </Container>

    )
}

export default NotFound