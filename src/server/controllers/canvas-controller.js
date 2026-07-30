import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filesDir = path.resolve(__dirname, '..', 'files');
fs.mkdirSync(filesDir, { recursive: true });

const isValidRoomId = (id) => typeof id === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(id);

class CanvasController {
    async uploadImage(req, res, next) {
        try {
            if (!isValidRoomId(req.query.id)) {
                return res.status(400).json({ message: 'Invalid room id' });
            }
            const data = req.body.img.replace(`data:image/png;base64,`, '');
            const filePath = path.resolve(filesDir, `${req.query.id}.png`);
            fs.writeFileSync(filePath, data, 'base64');
            return res.status(200).json({ message: 'File has been uploaded' });
        } catch (error) {
            next(error);
        }
    }

    async getImage(req, res, next) {
        try {
            if (!isValidRoomId(req.query.id)) {
                return res.status(400).json({ message: 'Invalid room id' });
            }
            const filePath = path.resolve(filesDir, `${req.query.id}.png`);
            if (fs.existsSync(filePath)) {
                const file = fs.readFileSync(filePath);
                const data = `data:image/png;base64,` + file.toString('base64');
                return res.json({ img: data });
            } else {
                return res.json({ img: null });
            }
        } catch (error) {
            next(error);
        }
    }
}

export default new CanvasController();