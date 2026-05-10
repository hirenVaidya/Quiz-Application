// import React from 'react'
// import { Grid } from '@mui/material'

// export default function Center(props) {
//     return (
//         <Grid container
//             direction="column"
//             alignItems="center"
//             justifyContent="center"
//             sx={{ minHeight: '100vh' }}>
//             <Grid item>
//                 {props.children}
//             </Grid>
//         </Grid>
//     );
// }
import React from 'react'
import { Box } from '@mui/material'

export default function Center(props) {
    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh'
        }}>
            {props.children}
        </Box>
    );
}