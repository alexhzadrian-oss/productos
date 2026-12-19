import server from './app/server.js';

const port = server.get('port') || 3000;

server.listen(port, () => {
    console.log(`El servidor esta corriendo en el puerto http://localhost:${port}`);
});