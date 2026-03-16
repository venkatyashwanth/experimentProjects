import { lazy, Suspense, useState } from 'react'
import './App.css'
import ErrorBoundary from './utils/ErrorBoundary'

const Profile = lazy(() => import('./components/Profile/Profile'))

function App() {
  const [show, setShow] = useState(false);
  return (
    <>
      <button
        onClick={() => setShow((prev) => !prev)}
      >Show Profile</button>
      {show &&
        <ErrorBoundary>
          <Suspense fallback={<p>loading...</p>}>
            <Profile />
          </Suspense>
        </ErrorBoundary>
      }

    </>
  )
}

export default App
