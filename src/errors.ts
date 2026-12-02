export class HttpError extends Error {
    constructor(
        public readonly status: number,
        message: string,
        public readonly code: string = 'HTTP_ERROR',
    ) {
        super(message);
        this.name = 'HttpError';
    }
}

export const notFound = (what: string): HttpError =>
    new HttpError(404, `${what} no encontrado`, 'NOT_FOUND');