import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();

export const createUser = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "No autorizado");
  }

  // Solo admins pueden crear usuarios
  const requester = await admin.firestore().doc(`users/${context.auth.uid}`).get();
  if (!requester.exists || requester.data()?.role !== "admin") {
    throw new functions.https.HttpsError("permission-denied", "Solo administradores");
  }

  const { email, password, displayName, role } = data;

  const userRecord = await admin.auth().createUser({
    email,
    password,
    displayName
  });

  await admin.firestore().doc(`users/${userRecord.uid}`).set({
    authUid: userRecord.uid,
    email,
    displayName,
    role,
    active: true,
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  });

  return { uid: userRecord.uid };
});

export const updateUser = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "No autorizado");
  }

  const requester = await admin.firestore().doc(`users/${context.auth.uid}`).get();
  if (!requester.exists || requester.data()?.role !== "admin") {
    throw new functions.https.HttpsError("permission-denied", "Solo administradores");
  }

  const { uid, displayName, role, active } = data;

  await admin.firestore().doc(`users/${uid}`).update({
    displayName,
    role,
    active
  });

  return { success: true };
});

