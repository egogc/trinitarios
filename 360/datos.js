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

export function gifHTML(escenaDestino) {
  return `
    <div class="marcador" onclick="irA('${escenaDestino}')">
      <div>
        <img class="normal" src="fotos/circle.gif" width="50" height="50">
        <img class="hover"  src="fotos/circle2.png" width="50" height="50">
      </div>
    </div>`;
}

export const escenas = {

  e00: {
    panorama: 'fotos/00.jpg',
    defaultYaw: '309.16deg',
    defaultPitch: '-59.01deg',
    markers: [
      {
        id: 'e00-a-e01',
        position: { yaw: '240.20deg', pitch: '-50.24deg' },
        html: marcadorHTML('Entrada', 'e01'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e00-a-e06',
        position: { yaw: '281.85deg', pitch: '-37.12deg' },
        html: marcadorHTML('Twister', 'e06'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e00-a-e04',
        position: { yaw: '271.79deg', pitch: '-31.03deg' },
        html: marcadorHTML('Entrada', 'e04'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
    ],
  },
  e01: {
    panorama: 'fotos/01.jpg',
    defaultYaw: '254.59deg',
    defaultPitch: '-6.30deg',
    markers: [
      {
        id: 'e01-a-e03',
        position: { yaw: '306.48deg', pitch: '-1.57deg' },
        html: marcadorHTML('Escaleras', 'e03'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e01-a-e02',
        position: { yaw: '236.93deg', pitch: '-4.04deg' },
        html: marcadorHTML('Parqueaderos', 'e02'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
    ],
  },
  e02: {
    panorama: 'fotos/02.jpg',
    defaultYaw: '1.56deg',
    defaultPitch: '-37.29deg',
    markers: [
      {
        id: 'e02-a-e04',
        position: { yaw: '337.41deg', pitch: '-18.10deg' },
        html: marcadorHTML('Entrada', 'e04'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e02-a-e06',
        position: { yaw: '353.11deg', pitch: '-15.19deg' },
        html: marcadorHTML('Twister', 'e06'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
    ],
  },
  e03: {
    panorama: 'fotos/03.jpg',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    markers: [
      {
        id: 'e03-a-e04',
        position: { yaw: '12.26deg', pitch: '7.41deg' },
        html: marcadorHTML('Entrada', 'e04'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
    ],
  },
  e04: {
    panorama: 'fotos/04.jpg',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    markers: [
      {
        id: 'e04-a-e05',
        position: { yaw: '4.97deg', pitch: '0.56deg' },
        html: marcadorHTML('Taquilla', 'e05'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e04-a-e06',
        position: { yaw: '72.75deg', pitch: '1.79deg' },
        html: marcadorHTML('Twister', 'e06'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e04-a-e03',
        position: { yaw: '142.13deg', pitch: '-3.30deg' },
        html: marcadorHTML('Escaleras', 'e03'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e04-a-e02',
        position: { yaw: '193.86deg', pitch: '-2.14deg' },
        html: marcadorHTML('Parqueaderos', 'e02'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
    ],
  },
  e05: {
    panorama: 'fotos/05.jpg',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    markers: [
      {
        id: 'e05-a-e04',
        position: { yaw: '192.78deg', pitch: '-0.96deg' },
        html: marcadorHTML('Entrada', 'e04'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
    ],
  },
  e06: {
    panorama: 'fotos/06.jpg',
    defaultYaw: '66.78deg',
    defaultPitch: '14.33deg',
    markers: [
      {
        id: 'e06-a-e04',
        position: { yaw: '239.43deg', pitch: '-1.21deg' },
        html: marcadorHTML('Entrada', 'e04'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e06-a-e07',
        position: { yaw: '29.64deg', pitch: '-3.91deg' },
        html: `<div class="marcador" onclick="irA('e07')">
          <div>
            <img class="normal" src="fotos/circle.gif" width="50" height="50">
            <img class="hover"  src="fotos/circle2.png" width="50" height="50">
          </div>
        </div>`,
        size: { width: 50, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e06-a-e07b',
        position: { yaw: '40.30deg', pitch: '0.80deg' },
        html: marcadorHTML('Spa', 'e07b'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
    ],
  },
  e07: {
    panorama: 'fotos/07.jpg',
    defaultYaw: '116.76deg',
    defaultPitch: '16.68deg',
    markers: [
      {
        id: 'e07-a-e07b',
        position: { yaw: '7.39deg', pitch: '-9.13deg' },
        html: marcadorHTML('Spa', 'e07b'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e07-a-e06',
        position: { yaw: '227.37deg', pitch: '-3.12deg' },
        html: marcadorHTML('Twister', 'e06'),
        size: { width: 320, height: 50 },
        anchor: 'center center',
      },
    ],
  },
  e07b: {
    panorama: 'fotos/07b.jpg',
    defaultYaw: '178.47deg',
    defaultPitch: '5.24deg',
    markers: [
      {
        id: 'e07b-a-e07c',
        position: { yaw: '198.99deg', pitch: '-3.92deg' },
        html: gifHTML('e07c'),
        size: { width: 50, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e07b-a-e07',
        position: { yaw: '144.88deg', pitch: '14.97deg' },
        html: gifHTML('e07'),
        size: { width: 50, height: 50 },
        anchor: 'center center',
      },
    ],
  },

  e07c: {
    panorama: 'fotos/07c.jpg',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    markers: [
      {
        id: 'e07c-a-e07d',
        position: { yaw: '194.66deg', pitch: '-13.86deg' },
        html: gifHTML('e07d'),
        size: { width: 50, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e07c-a-e07e',
        position: { yaw: '122.61deg', pitch: '-4.96deg' },
        html: gifHTML('e07e'),
        size: { width: 50, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e07c-a-e07f',
        position: { yaw: '104.04deg', pitch: '-9.66deg' },
        html: gifHTML('e07f'),
        size: { width: 50, height: 50 },
        anchor: 'center center',
      },
      {
        id: 'e07c-a-e07g',
        position: { yaw: '290.71deg', pitch: '1.06deg' },
        html: gifHTML('e07g'),
        size: { width: 50, height: 50 },
        anchor: 'center center',
      },
    ],
  },
  e07d: { panorama: 'fotos/07d.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e07e: { panorama: 'fotos/07e.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e07f: { panorama: 'fotos/07f.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e07g: { panorama: 'fotos/07g.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e07h: { panorama: 'fotos/07h.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e07i: { panorama: 'fotos/07i.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e07j: { panorama: 'fotos/07j.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e08: { panorama: 'fotos/08.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e09: { panorama: 'fotos/09.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e10: { panorama: 'fotos/10.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e11: { panorama: 'fotos/11.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e12: { panorama: 'fotos/12.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e13: { panorama: 'fotos/13.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e14: { panorama: 'fotos/14.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e15: { panorama: 'fotos/15.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e16: { panorama: 'fotos/16.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e17: { panorama: 'fotos/17.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e18: { panorama: 'fotos/18.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e19: { panorama: 'fotos/19.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e20: { panorama: 'fotos/20.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e21: { panorama: 'fotos/21.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e22: { panorama: 'fotos/22.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e23: { panorama: 'fotos/23.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },
  e24: { panorama: 'fotos/24.jpg', defaultYaw: '0deg', defaultPitch: '0deg', markers: [] },

};
