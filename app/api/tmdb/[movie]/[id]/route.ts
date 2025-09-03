import { NextRequest } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: { movie: string; id: string } }
) {
  const { movie, id } = params;

  let movieUrl: string | null = null;

  switch (movie) {
    case "nowplaying":
      movieUrl = `${process.env.TMDB_URL}movie/now_playing`;
      break;

    case "upcoming":
      movieUrl = `${process.env.TMDB_URL}movie/upcoming`;
      break;

    case "popular":
      movieUrl = `${process.env.TMDB_URL}movie/popular`;
      break;

    case "trailers":
      movieUrl = `${process.env.TMDB_URL}movie/${id}/videos`;
      break;

    default:
      return new Response("Invalid movie category", { status: 400 });
  }

  try {
    const response = await fetch(`${movieUrl}?api_key=${process.env.TMDB_API}`);
    const data = await response.json();
    return new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response("Failed to fetch data", { status: 500 });
  }
}
