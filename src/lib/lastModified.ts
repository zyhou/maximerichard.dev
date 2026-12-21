import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

/**
 * Date du dernier commit qui touche le fichier. Repli sur le mtime quand Git est
 * indisponible ou que le fichier n'est pas encore commité.
 * Un clone superficiel (shallow) donne la date du clone, pas celle du contenu.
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
