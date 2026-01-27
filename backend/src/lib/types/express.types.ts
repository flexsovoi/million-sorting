import { Request, Response } from "express";

/**
 * Универсальный тип для типизированного Express Request
 * @template Query - тип query параметров
 * @template Params - тип route параметров (по умолчанию Record<string, string>)
 * @template Body - тип body запроса (по умолчанию unknown)
 * @template ResBody - тип response body (по умолчанию unknown)
 */
export type TypedRequest<
  Query = unknown,
  Params = Record<string, string>,
  Body = unknown,
  ResBody = unknown,
> = Request<Params, ResBody, Body, Query>;

/**
 * Тип для ошибок в ответе API
 */
export type ErrorResponse =
  | { error: string }
  | { message: string }
  | { error: string; details?: unknown };

/**
 * Универсальный тип для типизированного Express Response
 * Поддерживает как успешные ответы (ResBody), так и ошибки (ErrorResponse)
 * @template ResBody - тип response body для успешного ответа (по умолчанию unknown)
 */
export type TypedResponse<ResBody = unknown> = Response<
  ResBody | ErrorResponse
>;
