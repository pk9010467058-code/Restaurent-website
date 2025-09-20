import {AppBar,Toolbar,Box,Divider, Drawer ,IconButton,Typography, MenuList} from "@mui/material"
import hotel from "../Images/Hotel.jpg";
import { Link } from "react-router-dom";
import FastfoodIcon from "@mui/icons-material/Fastfood"
import "../styles/HeaderStyles.css";
import MenuIcon from "@mui/icons-material/Menu";
import React,{useState} from "react";
function Header ()
{
    const [mobileopen,setMobileOpen] = useState(false);
    // handle Click Function
    const handleDrawerToggle =()=>{
        setMobileOpen(!mobileopen)
    }
     const drawer=(
        <Box onClick={handleDrawerToggle} sx={{textAlign:"center"}}>
            <Typography variant="h6" component="div" color={"goldenrod"} sx={{flexGrow:1,my:2,pl:2}}> 
              <img src={hotel} alt="hotel" height={40} width={40} edge="start"  />
                Raghavendra Hotel
            </Typography>
            <Divider/>
            <ul className="mobilenavigation-menu">
                <li>
                    <Link to={'/'}>Home</Link>
                </li>
                 <li>
                    <Link  to={"/menu"} >Menu</Link>
                </li>
                 <li>
                    <Link  to={"/about"} >About</Link>
                </li>
                <li>
                    <Link  to={"/contact"} >Contact</Link>
                </li>
                 
            </ul>
          
        </Box>
     )
    return(
       <Box>
        <AppBar component={"nav"} sx={{bgcolor:"black"}}>
          <Toolbar padding="2px">
           <IconButton color="inherit" aria-label="drawer" edge="start" sx={{mr:2  
             ,display:{sm:"none"} 
           }} onClick={handleDrawerToggle}>
               <MenuIcon/>
           </IconButton>
           <Typography variant="h6" component="div" color={"goldenrod"} sx={{flexGrow:1}}> 
            <img src={hotel} alt="hotel" height={40} width={40}  />
            Raghavendra Hotel</Typography>
          <Box sx={{display:{xs:"none" ,sm:"block"}}}>
            <ul className="navigation-menu">
                <li>
                    <Link to={'/'}>Home</Link>
                </li>
                 <li>
                    <Link  to={"/menu"} >Menu</Link>
                </li>
                 <li>
                    <Link  to={"/about"} >About</Link>
                </li>
                <li>
                    <Link  to={"/contact"} >Contact</Link>
                </li>
                 
            </ul>
            </Box>
            </Toolbar>
        </AppBar>
        <Box component={"nav"}>
        <Drawer variant="temporary" open={mobileopen} onClose={handleDrawerToggle} 
         sx={{display:{xs:"block", sm:"none"} ,
             "&.MuiDrawer-paper":{
                boxSizing:"border-box", 
                width:"240x"}}}>
                 {drawer}
            </Drawer>
        </Box>
        <Box >
        <Toolbar/>
        </Box>
       </Box>
    )
}
export default Header