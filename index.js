//import json server
const jsonServer=require('json-server');

//import cors
const cors=require(`cors`);

//create a server using json server
const server=jsonServer.create();

//set up a middle ware
const middleware=jsonServer.defaults();

//set up routes
const route=jsonServer.router('db.json');

//implementing use
server.use(cors());
server.use(middleware);
server.use(route);

//create an port
const PORT=process.env.PORT || 3000;


//start server
server.listen(PORT,()=>{
    console.log(`server running in ${PORT}`);
})

