const express = require("express");
const app = express();
const port = 3000;

app.get ('/', (req, res) => {
	res.send("Hello World en Node y Express");
});

app.listen(port, () => {
	console.log(`Servidor escuchando http:localhost:${port}`);
});
