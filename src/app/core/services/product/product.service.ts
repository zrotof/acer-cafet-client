import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Product } from "../../models/product";
import { map, Observable } from "rxjs";
import { environment } from "../../../../environments/environment.development";

@Injectable({
    providedIn: 'root'
})

export class ProductService {

    private readonly http = inject(HttpClient)
    private readonly baseProductUrl = environment.baseUrl + "products/";

    getProducts(): Observable<Product[]> {
        return this.http.get<Product[]>(this.baseProductUrl).pipe(
            map((response: any) => {
                return response;
            })
        );
    }
}