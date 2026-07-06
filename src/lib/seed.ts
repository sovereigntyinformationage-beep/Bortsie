
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, getDocs, query, writeBatch } from 'firebase/firestore';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, Auth } from 'firebase/auth';
import { firebaseConfig } from '@/firebase/config';

// NOTE: This seed script uses the client SDK. For full user management (like listing all users),
// you would typically use the Firebase Admin SDK in a secure backend environment.
// This script focuses on creating or updating data, which is suitable for development.

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const patients = [
  {
    fileNumber: "21212121",
    pin: "0267",
    firstName: "Test",
    lastName: "Patient",
    dateOfBirth: "1990-01-01",
    email: "test.patient.21212121@bortsie.com",
    phone: "123-456-7890",
    address: "123 Main St",
  },
  {
    fileNumber: "12345678",
    pin: "1234",
    firstName: "Jane",
    lastName: "Doe",
    dateOfBirth: "1985-05-15",
    email: "jane.doe.12345678@bortsie.com",
    phone: "987-654-3210",
    address: "456 Oak Ave",
  },
  {
    fileNumber: "98765432",
    pin: "5678",
    firstName: "Naziru",
    lastName: "Mohammed",
    dateOfBirth: "1992-08-25",
    email: "naziru.mohammed.98765432@bortsie.com",
    phone: "233-555-9999",
    address: "789 Tech Avenue",
  }
];

const doctors = [
    {
        username: "dr.alfred",
        password: "password123",
        firstName: "Bortsie",
        lastName: "Alfred",
        speciality: "General Practice",
        email: "bortsie.alfred@bortsie.com",
        phone: "555-111-2222"
    },
    {
        username: "dr.howser",
        password: "password456",
        firstName: "Doogie",
        lastName: "Howser",
        speciality: "Pediatrics",
        email: "doogie.howser@bortsie.com",
        phone: "555-333-4444"
    }
];

// This is a simplified user deletion for client-side.
// It requires signing in each user to delete them.
// In a real backend, you would use the Admin SDK's `deleteUsers` method.
async function clearAuthUsers(authInstance: Auth, users: any[], secretField: 'pin' | 'password') {
    console.log("Attempting to clear existing auth users...");
    for (const user of users) {
        try {
            const userCredential = await signInWithEmailAndPassword(authInstance, user.email, user[secretField]);
            await userCredential.user.delete();
            console.log(`Deleted existing auth user: ${user.email}`);
        } catch (error: any) {
            if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found') {
                // User does not exist or password changed, which is fine.
            } else {
                console.warn(`Could not delete user ${user.email}. It might not exist. Error: ${error.message}`);
            }
        }
    }
}

async function clearCollection(collectionName: string) {
    const collectionRef = collection(db, collectionName);
    const q = query(collectionRef);
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
        console.log(`Collection '${collectionName}' is already empty.`);
        return;
    }
    const batch = writeBatch(db);
    querySnapshot.forEach((doc) => {
        batch.delete(doc.ref);
    });
    await batch.commit();
    console.log(`Collection '${collectionName}' cleared.`);
}

async function seedPatients() {
    console.log("Clearing 'patients' collection...");
    await clearCollection('patients');
    
    // Clear existing auth users before seeding new ones
    await clearAuthUsers(auth, patients, 'pin');

    console.log("Seeding 'patients' collection and creating auth users...");
    for (const patient of patients) {
        try {
            // Create user in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, patient.email, patient.pin);
            const user = userCredential.user;
            console.log(`Successfully created auth user for ${patient.email} with UID: ${user.uid}`);
            
            // Use the UID from Auth as the document ID in Firestore
            const patientDocRef = doc(db, 'patients', user.uid);
            // Ensure the 'id' field in the document matches the auth UID
            const patientData = { ...patient, id: user.uid, dateAdded: new Date().toISOString() }; 
            await setDoc(patientDocRef, patientData);
            console.log(`Added patient ${patient.firstName} ${patient.lastName} to Firestore with ID: ${user.uid}`);

        } catch (error: any) {
            console.error(`Error creating user or adding patient for ${patient.email}:`, error.message);
        }
    }
}

async function seedDoctors() {
    console.log("Clearing 'doctors' collection...");
    await clearCollection('doctors');

    // Clear existing auth users before seeding new ones
    await clearAuthUsers(auth, doctors, 'password');
    
    console.log("Seeding 'doctors' collection and creating auth users...");
    for (const doctor of doctors) {
        try {
             // Create user in Firebase Auth
             const userCredential = await createUserWithEmailAndPassword(auth, doctor.email, doctor.password);
             const user = userCredential.user;
             console.log(`Successfully created auth user for ${doctor.email} with UID: ${user.uid}`);

            // Use the UID from Auth as the document ID in Firestore
            const doctorDocRef = doc(db, 'doctors', user.uid);
            const doctorData = { ...doctor, id: user.uid };
            await setDoc(doctorDocRef, doctorData);
            console.log(`Added doctor ${doctor.firstName} ${doctor.lastName} to Firestore with ID: ${user.uid}`);

        } catch (error: any) {
            console.error(`Error creating user or adding doctor for ${doctor.email}:`, error.message);
        }
    }
}

async function main() {
  console.log("Starting database seeding process...");
  await seedPatients();
  await seedDoctors();
  console.log("Database seeding completed! You may need to kill this process manually (Ctrl+C).");
}

main().catch((e) => {
  console.error("An error occurred during database seeding:", e);
  process.exit(1);
});
