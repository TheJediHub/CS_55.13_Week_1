// CS55-13-Fall-2026-Week-1

// use http package (shared code) from node.js
let myhttp = require("http");

// use http package createServer()
//that runs a web server
let myserver = myhttp.createServer(
    
    function( myrequest, myresponse ) {
        console.log( myrequest.url );
        
        let mytext;
        if ( myrequest.url === '/hey') {
            mytext = "Well hello there...";
        } else {
            mytext = "I don't know you!";
        }
        
        myresponse.writeHead ( 200, { "Content-Type": "text/plain" } );
        
        // writeHead() creates an http response header, including the status code myresponse.write(200 OK).  
        // writeHead() takes 1 args: http status code, MIME type 
        myresponse.writeHead ( 200, { "Content-Type": "text/plain" } );
        // end() returns some data and closes the response (sends it)
        myresponse.end( mytext + "\n");

    }
);

// ask http to start listening on a tcp port for incoming http requests
// listen() takes 2 arguments: 1: tcp port #, string of the ip address to listen (0.0.0.0)
myserver.listen( 8080, "127.0.0.1" );

