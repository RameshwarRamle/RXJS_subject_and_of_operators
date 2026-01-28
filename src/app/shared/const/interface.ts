export interface Istudent{
    fname:string,
    lname:string,
    email:string,
    contact:number,
    id:string
}

export interface Itodo{
    todoitem:string,
    todoid:string
}

export interface Imovie {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number; 
  vote_count: number;
}

export interface Ipost{
    title:string,
    body:string,
    id:number,
    userId:number
}


export interface Ipost{
    title:string,
    body:string,
    id:number,
    userId:number
}
