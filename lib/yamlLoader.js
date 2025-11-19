import fs from 'fs/promises';
import path from 'path';
import yaml from 'js-yaml';

export async function loadYaml(relPath) {
  const fullPath = path.resolve(process.cwd(), relPath);
  const raw = await fs.readFile(fullPath, 'utf8');
  return yaml.load(raw);
}
