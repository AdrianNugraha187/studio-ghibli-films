import { createFileRoute } from "@tanstack/react-router";
import DetailPage from "../../pages/DetailPage";

export const Route = createFileRoute("/films/$filmId")({
  component: FilmDetailComponent,
});

function FilmDetailComponent() {
  const { filmId } = Route.useParams();
  return <DetailPage filmId={filmId} />;
}
