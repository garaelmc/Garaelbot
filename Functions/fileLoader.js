const { glob } = require("glob");

async function loadFiles(dirName) {
    // En las versiones nuevas de glob, ya no hace falta promisify
    const files = await glob(process.cwd().replace(/\\/g, "/") + "/" + dirName + "/**/*.js");
    files.forEach(file => delete require.cache[require.resolve(file)]);
    return files;
}

module.exports = { loadFiles };