const db = require("./firebase");
const { ref, onValue, set } = require("firebase/database");
const screenshot = require("screenshot-desktop");
const path = require("path");

const commandRef = ref(db, "/");

onValue(commandRef, async (snapshot) => {

    const data = snapshot.val();

    if (!data) return;

    if (data.command === "screenshot") {

        const count = data.count || 1;

        console.log(`Taking ${count} screenshots...`);

        for (let i = 1; i <= count; i++) {

            const filename = path.join(__dirname, `screenshot_${i}.png`);

            await screenshot({
                filename
            });

            console.log(`Saved ${filename}`);
        }

        // Reset command
        await set(commandRef, {
            command: "",
            count: 0
        });

        console.log("Completed");
    }

});