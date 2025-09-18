import { useState } from "react";
import Item from "./Item";
import Header from "./Header";
import { Container, Divider, List } from "@mui/material";
import Form from "./Form";

    

export default function App() {

         
         const [data, setData] = useState([
            { id:3, name:"Orange", done:true},
            { id:2, name:"Lemon", done:false},
            { id:1, name:"Mango", done:false},
         ]);
         
         const add = name => { 
            const id = data[0].id + 1;
            if( name == "" ) return false;

                setData( [ {id, name, done:false} , ...data ] );
             }

             const toggle = id => {
               setData( 
                  data.map(data => { 
                  if(data.id == id) data.done = !data.done;   
                  return data;
               }) 
            );
         }


             const remove = id => {
                setData( data.filter( data => data.id != id ) );
             }

  return <>
              {/* <h1>REACT PROJECT FOR GITHUP</h1>
                 <p> Lists ({data.filter(data => !data.done).length}) </p> */}

               <Header count={ data.filter(data => !data.done).length } />  

               <Container maxWidth="sm" sx={{ mt:4 }} >
               <Form add={add} />
              <List>
                   { data.filter(data => !data.done).map(data => { return <Item
                             key = {data.id}
                             remove = {remove}
                             data = {data} 
                             toggle = {toggle}
                    /> }) }
              </List>

              <Divider />

              <List>
                   { data.filter(data => data.done).map(data => { return <Item
                             key = {data.id}
                             remove = {remove}
                             data = {data} 
                             toggle = {toggle}
                    /> }) }
              </List>
               </Container>
         </>
}