"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AirtableError = void 0;
class AirtableError extends Error {
    isAirtableError = true;
    sdk = 'Airtable';
    code;
    ctx;
    status = -1;
    // `err.notFound` rather than a magic number at every call site.
    get notFound() { return 404 === this.status; }
    constructor(code, msg, ctx) {
        super(msg);
        this.code = code;
        this.ctx = ctx;
    }
}
exports.AirtableError = AirtableError;
//# sourceMappingURL=AirtableError.js.map