import { useState } from 'react';

interface Props {
    email: string;
}

/**
 * Îlot React : le presse-papiers n'existe que côté navigateur.
 * Le lien mailto reste le comportement par défaut sans JS.
 */
export default function CopyEmail({ email }: Props) {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${email}`;
        }
    };

    return (
        <div className="copy-email">
            <a className="btn" href={`mailto:${email}`}>
                {email}
            </a>
            <button type="button" className="btn btn--ghost" onClick={copy}>
                {copied ? 'Copié !' : 'Copier'}
            </button>
            <output className="sr-only">{copied ? 'Adresse copiée' : ''}</output>
        </div>
    );
}
