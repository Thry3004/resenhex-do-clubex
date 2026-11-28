export function formatarParaBR(iso) {
  const [data, horario] = iso.split('T');
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano} ${horario.slice(0, 5)}`;
}

export function converterParaISO(texto) {
  const partes = texto.trim().match(/^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})$/);

  if (!partes) {
    throw new Error('Use o formato DD/MM/AAAA HH:mm.');
  }

  const [, dia, mes, ano, hora, minuto] = partes;
  const iso = `${ano}-${mes}-${dia}T${hora}:${minuto}:00`;
  const data = new Date(`${iso}Z`);

  if (Number.isNaN(data.getTime()) || data.toISOString().slice(0, 19) !== iso) {
    throw new Error('Informe uma data e um horário válidos.');
  }

  return iso;
}
