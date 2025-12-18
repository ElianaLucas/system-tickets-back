const admin = require('firebase-admin');
const fs = require('fs');

const serviceAccount = require('../serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function backupCollection(name) {
  const snapshot = await db.collection(name).get();

  const data = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  fs.writeFileSync(
    `backups/${name}.json`,
    JSON.stringify(data, null, 2)
  );

  console.log(`✔ Backup de ${name} generado`);
}

(async () => {
  await backupCollection('users');
  await backupCollection('tickets');
  await backupCollection('interactions');
})();
