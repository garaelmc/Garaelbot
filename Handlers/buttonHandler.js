async function loadButtons(client) {
    const { loadFiles } = require("../Functions/fileLoader");

    await client.buttons.clear();

    const Files = await loadFiles("Buttons");

    Files.forEach((file) => {
    const button = require(file);
    
    // Esto busca el nombre tanto si está en data como si no
    const name = button.data?.name || button.name;

    if (name) {
        client.buttons.set(name, button);
    }
});

    return console.log("Buttons Loaded")


}

module.exports = { loadButtons };