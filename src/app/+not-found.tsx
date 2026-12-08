import { Redirect } from 'expo-router';

// Any unknown address (for example when the web build is hosted inside another page)
// goes to the Home screen instead of an error page.
export default function NotFound() {
  return <Redirect href="/" />;
}
