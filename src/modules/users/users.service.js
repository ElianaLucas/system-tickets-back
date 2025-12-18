const { db, auth } = require('../../config/firebase');

const COLLECTION = 'users';

exports.createUserProfile = async ({ email, password, role }) => {
  // 1️⃣ Crear usuario en Firebase Authentication
  const userRecord = await auth.createUser({
    email,
    password
  });

  const uid = userRecord.uid;

  // 2️⃣ Crear perfil en Firestore
  const user = {
    email,
    role: role || 'user',
    created_at: new Date()
  };

  await db.collection(COLLECTION).doc(uid).set(user);

  return { uid, ...user };
};

exports.getUserProfile = async (uid) => {
  const snap = await db.collection(COLLECTION).doc(uid).get();

  if (!snap.exists) {
    throw new Error('Usuario no encontrado');
  }

  return { uid: snap.id, ...snap.data() };
};
exports.getAllUsers = async () => {
  const snap = await db.collection('users').get();

  return snap.docs.map(doc => ({
    uid: doc.id,
    ...doc.data()
  }));
};
