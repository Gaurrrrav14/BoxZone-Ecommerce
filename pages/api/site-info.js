import { loadYaml } from '../../lib/yamlLoader.js';

let cached = null;

export default async function handler(req, res) {
  try {
    if (!cached) {
      const cfg = await loadYaml('config/site.yml');
      cached = cfg;
    }
    res.status(200).json({ ok: true, config: cached });
  } catch (err) {
    console.error('Error loading site.yml', err);
    res.status(500).json({ ok: false, error: 'Failed to load config' });
  }
}
