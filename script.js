document.addEventListener('DOMContentLoaded', () => {
    const valA = document.getElementById('val-a');
    const valB = document.getElementById('val-b');
    const valE = document.getElementById('val-e');
    const valD = document.getElementById('val-d');

    const outC = document.getElementById('out-c');
    const outV = document.getElementById('out-v');
    const outP = document.getElementById('out-p');

    const allInputs = [valA, valB, valE, valD];

    function calculate() {
        const A = parseFloat(valA.value);
        const B = parseFloat(valB.value);
        const E = parseFloat(valE.value);
        const D = parseFloat(valD.value);

        let C = null;

        // Calculate Columna de Agua (C)
        if (!isNaN(A) && !isNaN(B)) {
            // formula: C = A - (B - E) if E has value. 
            // Note: If E is blank, B_adj = B. If E has value, B_adj = B - E
            const eVal = isNaN(E) ? 0 : E;
            const bAdj = B - eVal;
            C = A - bAdj;

            // Format output nicely
            outC.textContent = C.toFixed(2);
            outC.classList.remove('highlight-update');
            void outC.offsetWidth; // trigger reflow
            outC.classList.add('highlight-update');
        } else {
            outC.textContent = '--';
        }

        // Calculate Volumes
        if (C !== null && !isNaN(D)) {
            // V = C * (D/2)^2 * 3.14 * 1000
            const radius = D / 2;
            const volLitros = C * Math.pow(radius, 2) * 3.14 * 1000;

            // Volumen a 1 decimal
            outV.textContent = volLitros.toFixed(1);

            // Purge = V * 3 (entero)
            const purgeVol = Math.round(volLitros * 3);
            outP.textContent = purgeVol;
        } else {
            outV.textContent = '0.00';
            outP.textContent = '0.00';
        }
    }

    // Attach event listeners for real time calculating and dynamic classes
    allInputs.forEach(input => {
        input.addEventListener('input', () => {
            // Handle valid state class exactly as requested
            if (input.value !== '') {
                input.parentElement.classList.add('has-value');
            } else {
                input.parentElement.classList.remove('has-value');
            }

            calculate();
        });

        // Check initial state (e.g. on page refresh)
        if (input.value !== '') {
            input.parentElement.classList.add('has-value');
        }
    });

    // Initial calc trigger
    calculate();
});
