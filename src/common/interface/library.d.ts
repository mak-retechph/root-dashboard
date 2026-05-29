interface RTApiResponse<T, MType = unknown> {
   data: T;
   meta?: MType;
}

interface ValidatedFields {
   field: string;
   messages: string[];
}
interface RestError {
   status: string | number;
   code?: string;
   message: any;
   validationErrors?: ValidatedFields[];
}
interface RestErrorObject {
   error: RestError;
   requestId?: string;
}

export type { RTApiResponse, RestErrorObject, RestError, ValidatedFields };
