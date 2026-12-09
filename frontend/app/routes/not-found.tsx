import { ErrorPage } from "../root";

// The host answers unknown addresses with the prerendered 404.html. Its markup must be the 404
// message itself: an empty shell would make the browser build the message during hydration, and
// React reports that as a hydration mismatch (#418).
export default function NotFound() {
  return <ErrorPage notFound />;
}
