// Pegar en el HTML. Cambia USUARIO/REPO una sola vez (igual que en Samsung e iPhone).
const IMG_BASE = "https://cdn.jsdelivr.net/gh/USUARIO/REPO@main/";
const IMG_POCO = {
 "c71": {
  "thumb": "img/poco/c71/c71-thumb.webp",
  "fotos": [
   {
    "src": "img/poco/c71/c71-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/c71/c71-2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/c71/c71-3.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   }
  ]
 },
 "c85": {
  "thumb": "img/poco/c85/c85-thumb.webp",
  "fotos": [
   {
    "src": "img/poco/c85/c85-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/c85/c85-2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/c85/c85-3.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "f6": {
  "thumb": "img/poco/f6/f6-thumb.webp",
  "fotos": [
   {
    "src": "img/poco/f6/f6-1.webp",
    "w": 950,
    "h": 862,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/f6/f6-2-v2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/f6/f6-3.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/f6/f6-4.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "m6-pro": {
  "thumb": "img/poco/m6-pro/m6-pro-thumb.webp",
  "fotos": [
   {
    "src": "img/poco/m6-pro/m6-pro-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/m6-pro/m6-pro-2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/m6-pro/m6-pro-3-v2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "m7-pro-5g": {
  "thumb": "img/poco/m7-pro-5g/m7-pro-5g-thumb.webp",
  "fotos": [
   {
    "src": "img/poco/m7-pro-5g/m7-pro-5g-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/m7-pro-5g/m7-pro-5g-2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/m7-pro-5g/m7-pro-5g-3-v2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "x5-5g": {
  "thumb": "img/poco/x5-5g/x5-5g-thumb.webp",
  "fotos": [
   {
    "src": "img/poco/x5-5g/x5-5g-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/x5-5g/x5-5g-2.webp",
    "w": 1000,
    "h": 750,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/x5-5g/x5-5g-3-v2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "x7": {
  "thumb": "img/poco/x7/x7-thumb.webp",
  "fotos": [
   {
    "src": "img/poco/x7/x7-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/x7/x7-2.webp",
    "w": 1000,
    "h": 750,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/x7/x7-3-v2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "x7-pro": {
  "thumb": "img/poco/x7-pro/x7-pro-thumb-v2.webp",
  "fotos": [
   {
    "src": "img/poco/x7-pro/x7-pro-1-v2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/x7-pro/x7-pro-2-v2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/poco/x7-pro/x7-pro-3.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 }
};
// Uso: IMG_BASE + IMG_POCO['x7-pro'].thumb   (tarjeta)
//      IMG_BASE + IMG_POCO['x7-pro'].fotos[0].src   (galería / ficha)
