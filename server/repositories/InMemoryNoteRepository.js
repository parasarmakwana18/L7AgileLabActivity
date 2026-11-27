"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryNoteRepository = void 0;
const crypto_1 = require("crypto");
class InMemoryNoteRepository {
    notes = new Map();
    async findAll() {
        return [...this.notes.values()];
    }
    async findById(id) {
        return this.notes.get(id);
    }
    async create(input) {
        const now = new Date().toISOString();
        const note = {
            id: (0, crypto_1.randomUUID)(),
            title: input.title,
            body: input.body,
            createdAt: now,
            updatedAt: now,
        };
        this.notes.set(note.id, note);
        return note;
    }
    async update(id, input) {
        const existing = this.notes.get(id);
        if (!existing) {
            return undefined;
        }
        const updated = {
            ...existing,
            title: input.title,
            body: input.body,
            updatedAt: new Date().toISOString(),
        };
        this.notes.set(id, updated);
        return updated;
    }
    async delete(id) {
        return this.notes.delete(id);
    }
}
exports.InMemoryNoteRepository = InMemoryNoteRepository;
