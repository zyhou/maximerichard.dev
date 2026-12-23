import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

/**
 * Date of the last commit touching the file. Falls back to mtime when Git is
 * unavailable or the file is not committed yet.
 * A shallow clone gives the clone date, not the content date.
 */
export function lastModified(filePath: string): Date | undefined {
    try {
        const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', filePath], { encoding: 'utf8' }).trim();
        if (iso) return new Date(iso);
        return statSync(filePath).mtime;
    } catch {
        return undefined;
    }
}
