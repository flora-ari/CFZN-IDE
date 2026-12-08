export class ApiError extends Error {
  readonly code: string;
  readonly status: number;
  constructor(code: string, message: string, status: number) {
    super(message);
    this.code = code; this.status = status;
    this.name = 'ApiError';
  }

  static async fromResponse(response: Response, service: string) {
    const body = await response.json().catch(() => null) as { error?: { code?: string; message?: string } } | null;
    return new ApiError(body?.error?.code ?? 'HTTP_ERROR',
      body?.error?.message ?? `${service}请求失败（${response.status}）。`, response.status);
  }
}
