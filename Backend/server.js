require('dotenv').config();
const http = require('http');
const app = require('./app');
const { initializeSocket } = require('./socket'); // Import the socket functions
const port = process.env.PORT || 3000;
console.log(port, "pppppppoooorrrtt")

const server = http.createServer(app);

initializeSocket(server); // Initialize the socket server

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
