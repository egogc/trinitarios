// ─────────────────────────────────────────────
// datos.js — Escenas y marcadores del tour 360°
// ─────────────────────────────────────────────

export function marcadorHTML(label, escenaDestino) {
  return `
    <div class="marcador" onclick="irA('${escenaDestino}')">
      <div>
        <img class="normal" src="fotos/circle.gif" width="50" height="50">
        <img class="hover"  src="fotos/circle2.png" width="50" height="50">
      </div>
      <div class="marcador-label">
        <span>${label}</span>
      </div>
    </div>`;
}

export const escenas = {

  escena1: {
    panorama: 'fotos/escena1.jpg',
    defaultYaw: '303.11deg',
    defaultPitch: '-58.91deg',
    markers: [
      {
        id: 'ir-escena2',
        position: { yaw: '19.91deg', pitch: '-57.79deg' },
        html: marcadorHTML('Ir a Escena 2', 'escena2'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'foto-flotante',
        position: { yaw: '90deg', pitch: '0deg' },
        image: 'fotos/t1.png',
        size: { width: 200, height: 150 },
        anchor: 'center center',
        tooltip: 'Imagen flotante',
      },
    ],
  },

  escena2: {
    panorama: 'fotos/escena2.jpg',
    defaultYaw: '90deg',
    defaultPitch: '0deg',
    markers: [
      {
        id: 'ir-escena1',
        position: { yaw: '90deg', pitch: '5deg' },
        html: marcadorHTML('Ir a Escena 1', 'escena1'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
    ],
  },

  // ── Agrega aquí las escenas 3 a 25 ──────────────
  // Copia este bloque y ajusta los valores:
  //
  // escena3: {
  //   panorama: 'fotos/escena3.jpg',
  //   defaultYaw: '0deg',
  //   defaultPitch: '0deg',
  //   markers: [
  //     {
  //       id: 'ir-escenaX',
  //       position: { yaw: '0deg', pitch: '0deg' },
  //       html: marcadorHTML('Nombre del lugar', 'escenaX'),
  //       size: { width: 320, height: 50 },
  //       anchor: 'center center',
  //     },
  //   ],
  // },

};
