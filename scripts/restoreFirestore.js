const admin = require('firebase-admin');
const fs = require('fs');

const serviceAccount = require('../serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function restoreCollection(name) {
  const data = JSON.parse(
    fs.readFileSync(`backups/${name}.json`)
  );

  for (const item of data) {
    const { id, ...doc } = item;
    await db.collection(name).doc(id).set(doc);
  }

  console.log(`✔ Colección ${name} restaurada`);
}

(async () => {
  await restoreCollection('users');
  await restoreCollection('tickets');
  await restoreCollection('interactions');
})();
