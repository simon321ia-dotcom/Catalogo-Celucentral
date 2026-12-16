// Pegar en el HTML. Cambia USUARIO/REPO una sola vez (igual que en Samsung y POCO).
const IMG_BASE = "https://cdn.jsdelivr.net/gh/USUARIO/REPO@main/";
const IMG_IPHONE = {
 "11-pro-max": {
  "thumb": "img/iphone/11-pro-max/11-pro-max-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/11-pro-max/11-pro-max-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/11-pro-max/11-pro-max-2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/11-pro-max/11-pro-max-3.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   }
  ]
 },
 "12": {
  "thumb": "img/iphone/12/12-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/12/12-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/12/12-2.webp",
    "w": 980,
    "h": 907,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/12/12-3-v2.webp",
    "w": 1000,
    "h": 714,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/12/12-4.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   }
  ]
 },
 "13": {
  "thumb": "img/iphone/13/13-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/13/13-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/13/13-2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/13/13-3.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   }
  ]
 },
 "13-pro-max": {
  "thumb": "img/iphone/13-pro-max/13-pro-max-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/13-pro-max/13-pro-max-1.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   },
   {
    "src": "img/iphone/13-pro-max/13-pro-max-2.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   },
   {
    "src": "img/iphone/13-pro-max/13-pro-max-3.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "15": {
  "thumb": "img/iphone/15/15-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/15/15-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/15/15-2.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   },
   {
    "src": "img/iphone/15/15-3.webp",
    "w": 359,
    "h": 557,
    "baja_resolucion": true
   }
  ]
 },
 "15-pro-max": {
  "thumb": "img/iphone/15-pro-max/15-pro-max-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/15-pro-max/15-pro-max-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/15-pro-max/15-pro-max-2.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   },
   {
    "src": "img/iphone/15-pro-max/15-pro-max-3.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/15-pro-max/15-pro-max-4.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "16": {
  "thumb": "img/iphone/16/16-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/16/16-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/16/16-2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/16/16-3.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   }
  ]
 },
 "16-pro-max": {
  "thumb": "img/iphone/16-pro-max/16-pro-max-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/16-pro-max/16-pro-max-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/16-pro-max/16-pro-max-2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/16-pro-max/16-pro-max-3.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/16-pro-max/16-pro-max-4.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "17-pro-max": {
  "thumb": "img/iphone/17-pro-max/17-pro-max-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/17-pro-max/17-pro-max-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/17-pro-max/17-pro-max-2.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   },
   {
    "src": "img/iphone/17-pro-max/17-pro-max-3.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/17-pro-max/17-pro-max-4.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "18-pro": {
  "thumb": "img/iphone/18-pro/18-pro-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/18-pro/18-pro-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/18-pro/18-pro-2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/18-pro/18-pro-3-v2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 },
 "18-pro-max": {
  "thumb": "img/iphone/18-pro-max/18-pro-max-thumb.webp",
  "fotos": [
   {
    "src": "img/iphone/18-pro-max/18-pro-max-1.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/18-pro-max/18-pro-max-2.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   },
   {
    "src": "img/iphone/18-pro-max/18-pro-max-3.webp",
    "w": 447,
    "h": 447,
    "baja_resolucion": true
   },
   {
    "src": "img/iphone/18-pro-max/18-pro-max-4.webp",
    "w": 1000,
    "h": 1000,
    "baja_resolucion": false
   }
  ]
 }
};
// Uso: IMG_BASE + IMG_IPHONE['15-pro-max'].thumb   (tarjeta)
//      IMG_BASE + IMG_IPHONE['15-pro-max'].fotos[0].src   (galería / ficha)
