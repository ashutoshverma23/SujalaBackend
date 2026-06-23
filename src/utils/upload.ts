import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
// __dirname is backend/src/utils
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, '../../uploads');

export const saveBase64Image = (base64String: string, prefix: string): string => {
  if (!base64String) return '';
  const matches = base64String.match(/^data:image\/([A-Za-z-+\/]+);base64,(.+)$/);
  if (!matches || matches.length !== 3) {
    // If it's just raw base64 without the prefix
    try {
        const buffer = Buffer.from(base64String, 'base64');
        const filename = `${prefix}_${Date.now()}.jpg`;
        fs.writeFileSync(path.join(uploadsDir, filename), buffer);
        return `/uploads/${filename}`;
    } catch(e) {
        throw new Error('Invalid base64 string');
    }
  }
  const extension = matches[1] === 'jpeg' ? 'jpg' : matches[1];
  const buffer = Buffer.from(matches[2], 'base64');
  const filename = `${prefix}_${Date.now()}.${extension}`;
  fs.writeFileSync(path.join(uploadsDir, filename), buffer);
  return `/uploads/${filename}`;
};

export const saveBase64Pdf = (base64String: string, prefix: string): string => {
  if (!base64String) return '';
  const matches = base64String.match(/^data:application\/pdf;base64,(.+)$/);
  if (!matches || matches.length !== 2) {
    try {
      const buffer = Buffer.from(base64String, 'base64');
      const filename = `${prefix}_${Date.now()}.pdf`;
      fs.writeFileSync(path.join(uploadsDir, filename), buffer);
      return `/uploads/${filename}`;
    } catch(e) {
      throw new Error('Invalid base64 PDF string');
    }
  }
  const buffer = Buffer.from(matches[1], 'base64');
  const filename = `${prefix}_${Date.now()}.pdf`;
  fs.writeFileSync(path.join(uploadsDir, filename), buffer);
  return `/uploads/${filename}`;
};
