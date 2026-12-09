import app from "./app.js";
import env from "./config/env.js";

app.listen(env.PORT, () => {
  console.log(`Server http://localhost:${env.PORT} पर चल रहा है (${env.NODE_ENV})`);
});