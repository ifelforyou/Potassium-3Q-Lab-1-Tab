const c = 2.9978e8;

function calculateRelativisticKineticEnergy() {
    let velocity = parseFloat(document.getElementById("input-velocity").value);
    let mass = parseFloat(document.getElementById("input-mass").value);
    
    let relativisticKineticEnergy = (mass*c**2) / Math.sqrt (1/(1-(velocity**2/c**2)));    

    let result = `The Relativistic Kinetic Energy is ${relativisticKineticEnergy}`;
    document.getElementById('result').innerText = result;
}

 