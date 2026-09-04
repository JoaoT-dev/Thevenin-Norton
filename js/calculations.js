function toNumber(value) {
  if (value === null || value === undefined || value === '') {
    return NaN;
  }

  const numericValue = Number(value);
  return Number.isFinite(numericValue) ? numericValue : NaN;
}

function calculateLoadCurrent(vth, rth, rl) {
  if (!Number.isFinite(vth) || !Number.isFinite(rth) || !Number.isFinite(rl)) {
    return NaN;
  }

  if (rth < 0 || rl < 0) {
    return NaN;
  }

  if (rth + rl === 0) {
    return NaN;
  }

  return vth / (rth + rl);
}

function calculateLoadVoltage(current, rl) {
  if (!Number.isFinite(current) || !Number.isFinite(rl)) {
    return NaN;
  }

  if (rl < 0) {
    return NaN;
  }

  return current * rl;
}

function calculateLoadPower(current, rl) {
  if (!Number.isFinite(current) || !Number.isFinite(rl)) {
    return NaN;
  }

  if (rl < 0) {
    return NaN;
  }

  return (current * current) * rl;
}

function calculateMaximumPower(vth, rth) {
  if (!Number.isFinite(vth) || !Number.isFinite(rth)) {
    return NaN;
  }

  if (rth <= 0) {
    return NaN;
  }

  return (vth * vth) / (4 * rth);
}

function calculateNortonFromThevenin(vth, rth) {
  if (!Number.isFinite(vth) || !Number.isFinite(rth)) {
    return { in: NaN, rn: NaN };
  }

  if (rth <= 0) {
    return { in: NaN, rn: NaN };
  }

  return {
    in: vth / rth,
    rn: rth,
  };
}

function calculateTheveninFromNorton(inCurrent, rn) {
  if (!Number.isFinite(inCurrent) || !Number.isFinite(rn)) {
    return { vth: NaN, rth: NaN };
  }

  if (rn <= 0) {
    return { vth: NaN, rth: NaN };
  }

  return {
    vth: inCurrent * rn,
    rth: rn,
  };
}

function formatNumber(value, decimals = 2) {
  if (!Number.isFinite(value)) {
    return '—';
  }

  return Number(value).toLocaleString('pt-BR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}
