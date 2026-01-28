import { Injectable } from '@angular/core';
import{ HttpClient } from '@angular/common/http';
import { Ipost } from '../const/interface';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  BASE_URL: string = environment.BASE_URL;
  POST_URL : string = `${this.BASE_URL}/posts`;
  constructor(private httpClient : HttpClient) { }

  getallposts():Observable<Ipost[]>{
    return this.httpClient.get<Ipost[]>(this.POST_URL);
  }
}
