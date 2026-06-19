const screenshot = require("screenshot-desktop");
const NodeWebcam = require("node-webcam");
const path = require("path");

const { initializeApp } = require("firebase/app");
const {
  getDatabase,
  ref,
  onValue,
  set
} = require("firebase/database");

// ---------------- Firebase ----------------

const firebaseConfig = {
  apiKey: "AIzaSyBaObaPnfyJNpxO6Sow4DGBtq0fTPXfos8",
  authDomain: "bharath-84cde.firebaseapp.com",
  databaseURL: "https://bharath-84cde-default-rtdb.firebaseio.com",
  projectId: "bharath-84cde",
  storageBucket: "bharath-84cde.firebasestorage.app",
  messagingSenderId: "690452218414",
  appId: "1:690452218414:web:d54887fbd8e9f18223d5bf"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ---------------- Screenshot ----------------

async function takeScreenshots(count) {

  console.log(`Taking ${count} screenshot(s)...`);

  for (let i = 1; i <= count; i++) {

    const filename = path.join(process.cwd(), `screenshot_${i}.png`);

    await screenshot({
      filename
    });

    console.log(`Saved: ${filename}`);

    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}

// ---------------- Webcam ----------------

async function takePhotos(count) {

  console.log(`Taking ${count} photo(s)...`);

  for (let i = 1; i <= count; i++) {

    const webcam = NodeWebcam.create({
      width: 1280,
      height: 720,
      quality: 100,
      output: "jpeg",
      callbackReturn: "location",
      verbose: false
    });

    const filename = path.join(process.cwd(), `photo_${i}`);

    await new Promise((resolve, reject) => {

      webcam.capture(filename, (err, data) => {

        if (err) {
          reject(err);
          return;
        }

        console.log(`Saved: ${data}`);

        resolve();

      });

    });

    await new Promise(resolve => setTimeout(resolve, 3000));
  }
}

// ---------------- Firebase Listener ----------------

console.log("Waiting for commands from Firebase...");

const commandRef = ref(db, "/");

onValue(commandRef, async (snapshot) => {

  const data = snapshot.val();

  if (!data) return;

  const command = data.command;
  const count = Number(data.count) || 1;

  try {

    if (command === "screenshot") {

      await takeScreenshots(count);

    } else if (command === "photo") {

      await takePhotos(count);

    } else {

      return;

    }

    // Reset Firebase after completion
    await set(commandRef, {
      command: "",
      count: 0
    });

    console.log("Done. Waiting for next command...");

  } catch (err) {

    console.error(err);

  }

});