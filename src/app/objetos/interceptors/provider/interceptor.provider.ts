import { Provider } from "@angular/core";
import { HTTP_INTERCEPTORS } from "@angular/common/http";
import { LoaderInterceptor } from "../loader/loader.interceptor";

export const HttpInterceptorsProviders: Provider[] = [
    { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptor, multi: true }
];
