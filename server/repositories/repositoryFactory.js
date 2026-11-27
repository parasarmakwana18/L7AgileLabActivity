"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNoteRepository = createNoteRepository;
const InMemoryNoteRepository_1 = require("./InMemoryNoteRepository");
// The only place in the back end that names a concrete repository class.
function createNoteRepository(storeType) {
    switch (storeType) {
        case 'memory':
            return new InMemoryNoteRepository_1.InMemoryNoteRepository();
        default:
            throw new Error(`Unknown storetype: ${storeType}`);
    }
}
