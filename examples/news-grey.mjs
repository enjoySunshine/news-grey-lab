import { createHash } from 'node:crypto';
import { Image } from '../lib/index.js';

const strip = new Image(4, 1, {
  colorModel: 'RGB',
  data: new Uint8Array([10, 10, 10, 20, 0, 40, 0, 50, 0, 100, 80, 60]),
});
const pulled = strip.pullGrey();
const cells = [];
for (let column = 0; column < pulled.width; column++) {
  cells.push(String(pulled.getValue(column, 0, 0)));
}
console.log(cells.join(' '));

const width = 24;
const height = 16;
const data = new Uint8Array(width * height * 3);
for (let i = 0; i < data.length; i++) data[i] = (i * 13 + 5) & 255;
const page = new Image(width, height, { colorModel: 'RGB', data });
const grey = page.pullGrey();
const view = grey.getRawImage().data;
const raw = Buffer.from(view.buffer, view.byteOffset, view.byteLength);
console.log('page', createHash('sha256').update(raw).digest('hex'));
