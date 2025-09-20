import {Box ,Typography} from "@mui/material"
//import {AppBar,Toolbar,Box,Divider, Drawer ,IconButton,Typography, MenuList} from "@mui/material"
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
function Footer ()
{
    return(
       <Box sx={{textAlign:"center",bgcolor:"#1A1A19", color:"white" ,p:3}}>
         <Box sx={{my:3, "& svg":{
             fontSize:"60px",
             cursor:"pointer",mr:2} ,
             "& svg :hover":{
                   color:"goldenrod",
                   transform:"translateX(3px)",
                   transition: "all 400ms"
             }
         }}>
           <InstagramIcon/>
           <TwitterIcon/>
           <GitHubIcon/>
           <YouTubeIcon/>
         </Box>
         <Typography variant="h5" 
              sx={{"@media(max-width:600px":{
                   fontSize:"1rem",
              }}}>
              All Rights Reserved &copy; Techinfo YT    
          </Typography>
       </Box>       
    )
}
export default Footer