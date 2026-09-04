const exampleSteps = document.querySelectorAll('.example-step');
const exampleStage = document.getElementById('example-stage');
const prevStepBtn = document.getElementById('prev-step');
const nextStepBtn = document.getElementById('next-step');

let currentExampleStep = 0;

function updateExampleStepper() {
  exampleSteps.forEach((step, index) => {
    step.classList.toggle('active', index === currentExampleStep);
  });

  if (exampleStage) {
    exampleStage.textContent = `Etapa ${currentExampleStep + 1}`;
  }

  if (prevStepBtn) {
    prevStepBtn.disabled = currentExampleStep === 0;
    prevStepBtn.style.opacity = currentExampleStep === 0 ? '0.5' : '1';
  }

  if (nextStepBtn) {
    nextStepBtn.textContent = currentExampleStep === exampleSteps.length - 1 ? 'Revisar' : 'Próximo passo';
  }
}

if (exampleSteps.length > 0) {
  prevStepBtn?.addEventListener('click', () => {
    if (currentExampleStep > 0) {
      currentExampleStep -= 1;
      updateExampleStepper();
    }
  });

  nextStepBtn?.addEventListener('click', () => {
    if (currentExampleStep < exampleSteps.length - 1) {
      currentExampleStep += 1;
      updateExampleStepper();
    } else {
      currentExampleStep = 0;
      updateExampleStepper();
    }
  });

  updateExampleStepper();
}

const converterMode = document.getElementById('converter-mode');
const converterA = document.getElementById('converter-a');
const converterB = document.getElementById('converter-b');
const convertBtn = document.getElementById('convert-btn');
const converterOutput = document.getElementById('converter-output');

if (convertBtn) {
  convertBtn.addEventListener('click', () => {
    const mode = converterMode?.value ?? 'thevenin-to-norton';
    const valueA = toNumber(converterA?.value ?? 0);
    const valueB = toNumber(converterB?.value ?? 0);

    if (!Number.isFinite(valueA) || !Number.isFinite(valueB) || valueB === 0) {
      if (converterOutput) {
        converterOutput.textContent = 'Entrada inválida. Verifique os valores e não use resistência zero.';
      }
      return;
    }

    if (mode === 'thevenin-to-norton') {
      const inCurrent = valueA / valueB;
      const rn = valueB;
      if (converterOutput) {
        const textIn = inCurrent >= 1 ? `${formatNumber(inCurrent)} A` : `${formatNumber(inCurrent * 1000)} mA`;
        const textRn = rn >= 1000 ? `${formatNumber(rn / 1000)} kΩ` : `${formatNumber(rn)} Ω`;
        converterOutput.textContent = `IN = ${textIn} e RN = ${textRn}`;
      }
      return;
    }

    const vth = valueA * valueB;
    const rth = valueB;
    if (converterOutput) {
      const textVth = vth >= 1000 ? `${formatNumber(vth / 1000)} kV` : `${formatNumber(vth)} V`;
      const textRth = rth >= 1000 ? `${formatNumber(rth / 1000)} kΩ` : `${formatNumber(rth)} Ω`;
      converterOutput.textContent = `VTH = ${textVth} e RTH = ${textRth}`;
    }
  });
}
