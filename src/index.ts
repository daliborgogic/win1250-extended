// Complete mapping for the Windows-1250 extended ASCII range (0x80 - 0xFF)
// Packed into a string indexed by (charCode - 0x80) to eliminate object lookup overhead.
const WIN1250_EXTENDED = "€\uFFFD‚\uFFFD„…†‡\uFFFD‰Š‹ŚŤŽŹ\uFFFD\uFFFD’\uFFFD”•–—\uFFFD™š›śťžź\u00A0ˇ˘Ł¤Ą¦§¨©Ş«¬\u00AD®Ż°±˛ł´µ¶·¸ąş»Ľ˝ľżŔÁÂĂÄĹĆÇČÉĘËĚÍÎĎĐŃŇÓÔŐÖ×ŘŮÚŰÜÝŢßŕáâăäĺćçčéęëěíîďđńňóôőö÷řůúűüýţ˙";

export function decodeWindows1250Legacy(encodedText: string): string {
    if (typeof TextDecoder !== 'undefined') {
        const len = encodedText.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = encodedText.charCodeAt(i) & 0xFF;
        }
        return new TextDecoder('windows-1250').decode(bytes);
    }

    // Ultrafast string-builder fallback if TextDecoder is missing
    let result = '';
    for (let i = 0; i < encodedText.length; i++) {
        const code = encodedText.charCodeAt(i);
        if (code >= 0x80 && code <= 0xFF) {
            result += WIN1250_EXTENDED[code - 0x80];
        } else {
            result += encodedText[i];
        }
    }
    return result;
}