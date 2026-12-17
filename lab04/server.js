import { app } from "./app.js";

const port = Number(process.env.PORT ?? 3000);

app.listen(port, (err) => {
  if (err) {
    console.error(err.code === "EADDRINUSE" ? `Port ${port} is already in use. Stop the other server with Ctrl + C.` : err.message);
    process.exit(1);
  }
  console.log(`Kad Café server: http://localhost:${port}`);
});
