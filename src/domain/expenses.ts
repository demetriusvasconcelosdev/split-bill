export const totalPaid = (rows: { cents: number }[]) =>
  rows.reduce((s, x) => s + x.cents, 0);
