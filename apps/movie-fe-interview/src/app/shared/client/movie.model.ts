export interface Movie {
  id: string
  title: string
  popularity: string
  image: Image
  slug: string
  runtime: string
  released: string
  genres: string[]
  budget: number
}

export interface Image {
  url: string
  title: string
}
