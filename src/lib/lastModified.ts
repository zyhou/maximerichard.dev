import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

export function lastModified(filePath: string): Date | undefined {
    try {
        const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', filePath], { encoding: 'utf8' }).trim();
        if (iso) return new Date(iso);
        return statSync(filePath).mtime;
    } catch {
        return undefined;
    }
}
