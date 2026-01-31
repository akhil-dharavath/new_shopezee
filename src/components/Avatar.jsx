import React, { useState } from 'react'
import { User } from 'lucide-react'

export default function Avatar({ src, name, size = 40, className = '' }) {
    const [imgError, setImgError] = useState(false)

    // Generate random pastel color based on name
    const getColor = (str) => {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
        return '#' + '00000'.substring(0, 6 - c.length) + c;
    }

    // Ensure high contrast logic or just keep it simple pastel
    const bg = name ? getColor(name) : '#ccc'

    if (src && !imgError) {
        return (
            <img
                src={src}
                alt={name}
                onError={() => setImgError(true)}
                className={className}
                style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover' }}
            />
        )
    }

    return (
        <div
            className={className}
            style={{
                width: size,
                height: size,
                borderRadius: '50%',
                background: bg,
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                fontSize: size * 0.4,
                textTransform: 'uppercase'
            }}
        >
            {name ? name.charAt(0) : <User size={size * 0.5} />}
        </div>
    )
}
