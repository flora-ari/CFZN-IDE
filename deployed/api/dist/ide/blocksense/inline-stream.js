"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.consumeInlineSse = consumeInlineSse;
/** A bounded POST-SSE decoder. Never reconnects and never logs provider data. */
async function consumeInlineSse(body, signal, consume) {
    const reader = body.getReader(), decoder = new TextDecoder('utf-8', { fatal: true });
    let pending = '', size = 0, name = '', data = [], frameBytes = 0;
    const abort = () => { void reader.cancel().catch(() => { }); };
    signal.addEventListener('abort', abort, { once: true });
    const line = async (text) => {
        frameBytes += Buffer.byteLength(text);
        if (frameBytes > 16384)
            throw new Error('Invalid SSE frame');
        if (text === '') {
            if (data.length)
                await consume(name || 'message', JSON.parse(data.join('\n')));
            name = '';
            data = [];
            frameBytes = 0;
            return;
        }
        if (text.startsWith(':'))
            return;
        const colon = text.indexOf(':'), field = colon < 0 ? text : text.slice(0, colon);
        let value = colon < 0 ? '' : text.slice(colon + 1);
        if (value.startsWith(' '))
            value = value.slice(1);
        if (field === 'event')
            name = value;
        else if (field === 'data')
            data.push(value);
        else
            throw new Error('Unexpected SSE field');
    };
    try {
        while (true) {
            signal.throwIfAborted();
            const item = await reader.read();
            signal.throwIfAborted();
            if (item.done)
                break;
            size += item.value.byteLength;
            if (size > 65536)
                throw new Error('SSE exceeds limit');
            pending += decoder.decode(item.value, { stream: true });
            let match;
            while ((match = /\r\n|\r|\n/.exec(pending))) {
                if (match[0] === '\r' && match.index === pending.length - 1)
                    break;
                const text = pending.slice(0, match.index);
                pending = pending.slice(match.index + match[0].length);
                await line(text);
            }
            if (pending.length > 16384)
                throw new Error('SSE line exceeds limit');
        }
        pending += decoder.decode();
        // A frame is committed only by a blank line, not an arbitrary EOF.
        if (pending || name || data.length)
            throw new Error('Incomplete SSE frame');
    }
    finally {
        signal.removeEventListener('abort', abort);
        await reader.cancel().catch(() => { });
        reader.releaseLock();
    }
}
