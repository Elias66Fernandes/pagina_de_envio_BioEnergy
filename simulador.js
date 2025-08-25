document.addEventListener('DOMContentLoaded', function() {
    const steps = document.querySelectorAll('.step');
    const nextButtons = document.querySelectorAll('.next-step');
    const prevButtons = document.querySelectorAll('.prev-step');
    const form = document.getElementById('pyrolysis-form');
    const progressBar = document.querySelector('.progress-bar');
    let currentStep = 0;

    function showStep(stepIndex) {
        steps.forEach((step, index) => {
            step.style.display = index === stepIndex ? 'block' : 'none';
        });
        updateProgressBar(stepIndex);
    }

    function updateProgressBar(stepIndex) {
        const progress = ((stepIndex + 1) / steps.length) * 100;
        progressBar.style.width = `${progress}%`;
        progressBar.setAttribute('aria-valuenow', progress);
    }

    nextButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentStep < steps.length - 1) {
                currentStep++;
                showStep(currentStep);
            }
        });
    });

    prevButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                showStep(currentStep);
            }
        });
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Simulação iniciada! (Essa é uma demonstração de frontend)');
        // Lógica para enviar os dados para o backend
    });

    showStep(currentStep);

    // Dynamic value display for sliders
    const temperatureInput = document.getElementById('temperature');
    const tempValueSpan = document.getElementById('tempValue');
    temperatureInput.addEventListener('input', (e) => {
        tempValueSpan.textContent = e.target.value;
    });

    const feedRateInput = document.getElementById('feedRate');
    const feedValueSpan = document.getElementById('feedValue');
    feedRateInput.addEventListener('input', (e) => {
        feedValueSpan.textContent = e.target.value;
    });

    const airFlowInput = document.getElementById('airFlow');
    const airValueSpan = document.getElementById('airValue');
    airFlowInput.addEventListener('input', (e) => {
        airValueSpan.textContent = e.target.value;
    });

    const residenceTimeInput = document.getElementById('residenceTime');
    const residenceValueSpan = document.getElementById('residenceValue');
    residenceTimeInput.addEventListener('input', (e) => {
        residenceValueSpan.textContent = e.target.value;
    });

    const pressureInput = document.getElementById('pressure');
    const pressureValueSpan = document.getElementById('pressureValue');
    pressureInput.addEventListener('input', (e) => {
        pressureValueSpan.textContent = e.target.value;
    });
});