const app = require("./app");
const main = require("../Database/db_conn");

const PORT = 3000;

main()
    .then(() => {
        console.log("Connected with Database.");
        app.listen(PORT, () => {
            console.log(`Listening on port ${PORT}.`);
        });
    })
    .catch(err => console.log(err));
