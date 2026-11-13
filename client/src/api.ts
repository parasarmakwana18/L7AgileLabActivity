export interface Note {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface NoteInput {
  title: string;
  body: string;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });

  if (!response.ok) {
    const problem: unknown = await response.json().catch(() => ({}));

    let message = `Request failed (${response.status})`;

    if (typeof problem === 'object' && problem !== null) {
      if ('error' in problem && typeof problem.error === 'string') {
        message = problem.error;
      } else if (
        'errors' in problem &&
        Array.isArray(problem.errors) &&
        problem.errors.every((error) => typeof error === 'string') &&
        problem.errors.length > 0
      ) {
        message = problem.errors.join('. ');
      } else if ('message' in problem && typeof problem.message === 'string') {
        message = problem.message;
      }
    }

    throw new Error(message);
  }

  // A 204 response has no body to parse.
  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

// GET: List all notes
export function listNotes(): Promise<Note[]> {
  return request<Note[]>('/api/notes');
}

// POST: Create a note
export function createNote(input: NoteInput): Promise<Note> {
  return request<Note>('/api/notes', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

// PUT: Update a note
export function updateNote(id: string, input: NoteInput): Promise<Note> {
  return request<Note>(`/api/notes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

// DELETE: Delete a note
export function deleteNote(id: string): Promise<void> {
  return request<void>(`/api/notes/${id}`, {
    method: 'DELETE',
  });
}
