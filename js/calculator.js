document.addEventListener('DOMContentLoaded', () => {
  const theveninBtn = document.getElementById('calc-thevenin-btn');
  const nortonBtn = document.getElementById('calc-norton-btn');

  function updateTheveninCalculator() {
    const vth = toNumber(document.getElementById('calc-vth')?.value ?? 0);
    const rth = toNumber(document.getElementById('calc-rth')?.value ?? 0);
    const rl = toNumber(document.getElementById('calc-rl')?.value ?? 0);
    const output = document.getElementById('calc-thevenin-output');

    if (!Number.isFinite(vth) || !Number.isFinite(rth) || !Number.isFinite(rl) || rth + rl === 0 || rth < 0 || rl < 0) {
      if (output) output.textContent = 'Valores inválidos. Verifique VTH, RTH e RL.';
      return;
    }

    const il = calculateLoadCurrent(vth, rth, rl);
    const vl = calculateLoadVoltage(il, rl);
    const pl = calculateLoadPower(il, rl);
    const pMax = calculateMaximumPower(vth, rth);

    const pmaxField = document.getElementById('calc-pmax');
    if (pmaxField) pmaxField.value = Number.isFinite(pMax) ? pMax.toFixed(4) : '0';

    if (output) {
      output.textContent = `IL = ${formatNumber(il * 1000, 2)} mA, VL = ${formatNumber(vl, 2)} V, PL = ${formatNumber(pl * 1000, 2)} mW`;
    }
  }

  function updateNortonCalculator() {
    const inCurrent = toNumber(document.getElementById('calc-in')?.value ?? 0);
    const rn = toNumber(document.getElementById('calc-rn')?.value ?? 0);
    const rl = toNumber(document.getElementById('calc-rl-n')?.value ?? 0);
    const output = document.getElementById('calc-norton-output');

    if (!Number.isFinite(inCurrent) || !Number.isFinite(rn) || !Number.isFinite(rl) || rn <= 0 || rl < 0) {
      if (output) output.textContent = 'Valores inválidos. Verifique IN, RN e RL.';
      return;
    }

    const vth = calculateTheveninFromNorton(inCurrent, rn).vth;
    const il = calculateLoadCurrent(vth, rn, rl);
    const vl = calculateLoadVoltage(il, rl);
    const pl = calculateLoadPower(il, rl);
    const pMax = calculateMaximumPower(vth, rn);

    const pmaxField = document.getElementById('calc-pmax-n');
    if (pmaxField) pmaxField.value = Number.isFinite(pMax) ? pMax.toFixed(4) : '0';

    if (output) {
      output.textContent = `IL = ${formatNumber(il * 1000, 2)} mA, VL = ${formatNumber(vl, 2)} V, PL = ${formatNumber(pl * 1000, 2)} mW`;
    }
  }

  if (theveninBtn) {
    theveninBtn.addEventListener('click', updateTheveninCalculator);
    ['calc-vth', 'calc-rth', 'calc-rl'].forEach((id) => {
      const field = document.getElementById(id);
      field?.addEventListener('input', updateTheveninCalculator);
    });
  }

  if (nortonBtn) {
    nortonBtn.addEventListener('click', updateNortonCalculator);
    ['calc-in', 'calc-rn', 'calc-rl-n'].forEach((id) => {
      const field = document.getElementById(id);
      field?.addEventListener('input', updateNortonCalculator);
    });
  }

  updateTheveninCalculator();
  updateNortonCalculator();
});
