const code = document.getElementById('code');
const run = document.getElementById('run');
const output = document.getElementById('output');

let pyodide = null;
let pythonReady = false;

async function initializePython() {
    console.log("Initializing Python...");

    pyodide = await loadPyodide();

    pythonReady = true;

    console.log("Python is ready!");

    return pyodide;
}

initializePython();

async function runPython(code) {
    if (!pyodide) {
        console.log("Python is not ready!");
        return;
    }

    let pythonOutput = "";

    pyodide.setStdout({
        batched: (text) => {
            pythonOutput += text + "\n";
        }
    })

    try {
        await pyodide.runPythonAsync(code);

        return pythonOutput || "Code executed successfully!";
    } 
    catch (error) {
        return error.toString();
    }
}

run.addEventListener('click', async () => {
    if (!pythonReady) {
        output.textContent = "Python is still loading...";
        return;
    }

    output.textContent = "Running...";

    const result = await runPython(code.value);

    output.textContent = result ?? "Code executed successfully!";
})