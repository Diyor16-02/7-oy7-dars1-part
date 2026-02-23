

import { AuthRoute, DashboardRoute } from "./routes";
import { useCookies } from "react-cookie";

const App = () => {
  const [cookies] = useCookies(['token']);

  return cookies.token ? <AuthRoute/> : <DashboardRoute />
}

export default App

