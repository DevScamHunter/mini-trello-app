import { env } from './config/env';
import { initFirebase } from './config/firebase';
import { buildApp } from './app';

initFirebase();
let app = buildApp();

app.listen(env.PORT, () => {
  console.log(`API listening on http://localhost:${env.PORT}`);
});
