import { ListItem, ListItemText, IconButton } from "@mui/material"

import {
    Delete as DeleteIcon,
    SquareOutlined as CheckIcon,
    Check as DoneIcon,
} from "@mui/icons-material"


export default function Item({data, toggle, remove}) {
          return <ListItem> 
                     <IconButton onClick={ () => toggle( data.id ) } >
                        { data.done ? <DoneIcon color="success" />
                                    : <CheckIcon color="warning" /> 
                         }
                     </IconButton>
                        <ListItemText primary={data.name}  />
                     <IconButton onClick={ () => remove( data.id ) } >
                        <DeleteIcon />
                     </IconButton>
                 </ListItem>
       }