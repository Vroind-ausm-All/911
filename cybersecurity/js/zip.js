/* Kleiner ZIP-Schreiber ohne Kompression. dateien: [{name, daten: Uint8Array}] */
const baueZip = (() => {
  const tabelle = Uint32Array.from({length: 256}, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n; });
  const crc = d => { let c = ~0; for (const b of d) c = tabelle[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; };
  return dateien => {
    const j = new Date(), zeit = j.getHours() << 11 | j.getMinutes() << 5 | j.getSeconds() >> 1;
    const datum = (j.getFullYear() - 1980) << 9 | (j.getMonth() + 1) << 5 | j.getDate();
    const teile = [], verzeichnis = []; let ort = 0;
    /* felder: [Bytes, Wert] in Little Endian */
    const kopf = felder => { const a = new DataView(new ArrayBuffer(felder.reduce((s, f) => s + f[0], 0))); let o = 0;
      for (const [n, w] of felder) { n === 4 ? a.setUint32(o, w, true) : a.setUint16(o, w, true); o += n; } return new Uint8Array(a.buffer); };
    for (const {name, daten} of dateien) {
      const n = new TextEncoder().encode(name), gemeinsam = [[2, 20], [2, 0x0800], [2, 0], [2, zeit], [2, datum], [4, crc(daten)], [4, daten.length], [4, daten.length], [2, n.length], [2, 0]];
      const lokal = kopf([[4, 0x04034b50], ...gemeinsam]);
      verzeichnis.push(kopf([[4, 0x02014b50], [2, 20], ...gemeinsam, [2, 0], [2, 0], [2, 0], [4, 0], [4, ort]]), n);
      teile.push(lokal, n, daten); ort += lokal.length + n.length + daten.length;
    }
    const groesse = verzeichnis.reduce((s, t) => s + t.length, 0);
    return new Blob([...teile, ...verzeichnis, kopf([[4, 0x06054b50], [2, 0], [2, 0], [2, dateien.length], [2, dateien.length], [4, groesse], [4, ort], [2, 0]])], {type: "application/zip"});
  };
})();
