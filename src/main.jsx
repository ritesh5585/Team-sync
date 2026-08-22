import { createRoot } from 'react-dom/client'
import './index.css'
import AppRouter from './app/routes/AppRoutes.jsx'
import { Provider } from 'react-redux'
import {store} from "./app/Store.jsx"

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <AppRouter />
  </Provider>,
)
