import axios, {
   isAxiosError,
   type AxiosInstance,
   type AxiosResponse,
   type CreateAxiosDefaults,
   type RawAxiosRequestHeaders,
} from "axios";
import type { Tenant } from "../common/interface/tenant";
import type { RTApiResponse } from "../common/interface/library";
class HttpService {
   public axios: AxiosInstance;

   constructor(baseURL: string, token?: string, tenant?: Tenant) {
      const axiosHeaders: RawAxiosRequestHeaders = {};
      if (token && tenant) {
         axiosHeaders["X-Tenant-Subdomain"] = tenant.subdomain;
         axiosHeaders["X-Tenant-ID"] = tenant.id;
         axiosHeaders.Authorization = `bearer ${token}`;
      }
      const axiosParams: CreateAxiosDefaults = {
         baseURL,
         headers: {
            "X-Requested-By": "Retech Inc.",
            "Content-Type": "application/json;charset=utf-8",
            Accept: "application/json",
            ...axiosHeaders,
         },
         responseType: "json",
         withCredentials: true,
      };
      this.axios = axios.create(axiosParams);
   }

   async Get<T, MType = unknown>(endpoint: string): Promise<RTApiResponse<T, MType>> {
      try {
         const { data }: AxiosResponse<RTApiResponse<T, MType>> = await this.axios.get(endpoint);
         return data;
      } catch (e: unknown) {
         throw NegotiateCatch(e);
      }
   }

   async Post<T>(endpoint: string, param?: T) {
      try {
         const result: AxiosResponse = await this.axios.post(endpoint, param);
         const data = result.data;
         return data;
      } catch (e: unknown) {
         throw NegotiateCatch(e);
      }
   }

   async Patch<T>(endpoint: string, param?: T) {
      try {
         const result: AxiosResponse = await this.axios.patch(endpoint, param);
         const data = result.data;
         return data;
      } catch (e: unknown) {
         throw NegotiateCatch(e);
      }
   }
   async Put<T>(endpoint: string, param?: T) {
      try {
         const result: AxiosResponse = await this.axios.put(endpoint, param);
         const data = result.data;
         return data;
      } catch (e: unknown) {
         throw NegotiateCatch(e);
      }
   }
   async Delete(endpoint: string) {
      try {
         const result: AxiosResponse = await this.axios.delete(endpoint);
         const data = result.data;
         return data;
      } catch (e: unknown) {
         throw NegotiateCatch(e);
      }
   }
}

const NegotiateCatch = (err: unknown) => {
   if (isAxiosError(err)) {
      if (err?.response) {
         const erorObject = err?.response?.data as RestErrorObject;
         throw erorObject;
      }
   }
   const unknownError = err as any;
   const error: RestErrorObject = {
      error: {
         code: "UNKNOWN",
         message: unknownError.message,
         status: 500,
      },
   };
   throw error;
};

export default HttpService;
