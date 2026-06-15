import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import ScrollToTop from './components/ScrollToTop';
import NotFoundPage from './pages/NotFoundPage';

const HomePage = lazy(() => import('./pages/HomePage'));
const JavaScriptBasics = lazy(() => import('./pages/JavaScriptBasics'));
const ReactCommonTasks = lazy(() => import('./pages/ReactCommonTasks'));
const CSSLayoutTricks = lazy(() => import('./pages/CSSLayoutTricks'));
const HTMLStructure = lazy(() => import('./pages/HTMLStructure'));
const StringManipulation = lazy(() => import('./pages/StringManipulation'));
const ArrayOperations = lazy(() => import('./pages/ArrayOperations'));
const GitDailyCommands = lazy(() => import('./pages/GitDailyCommands'));
const RailsPage = lazy(() => import('./pages/RailsPage'));
const PythonPage = lazy(() => import('./pages/PythonPage'));
const TypeScriptPage = lazy(() => import('./pages/TypeScriptPage'));
const VuePage = lazy(() => import('./pages/VuePage'));
const ObjectManipulation = lazy(() => import('./pages/ObjectManipulation'));
const DockerPage = lazy(() => import('./pages/DockerPage'));
const SQLBasics = lazy(() => import('./pages/SQLBasics'));
const AsyncProgramming = lazy(() => import('./pages/AsyncProgramming'));
const JavaPage = lazy(() => import('./pages/JavaPage'));
const CSharpPage = lazy(() => import('./pages/CSharpPage'));
const GoPage = lazy(() => import('./pages/GoPage'));
const NextJSPage = lazy(() => import('./pages/NextJSPage'));
const TailwindPage = lazy(() => import('./pages/TailwindPage'));
const NodeJSPage = lazy(() => import('./pages/NodeJSPage'));
const RestAPIPage = lazy(() => import('./pages/RestAPIPage'));
const RegexPage = lazy(() => import('./pages/RegexPage'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={
        <div className="loading-fallback" role="status" aria-label="Loading">
          <div className="loading-fallback__spinner" aria-hidden="true" />
          <p className="loading-fallback__brand">
            <span className="text-green-300">[</span>
            <span className="text-green-400">CodeBank</span>
            <span className="text-green-300">]</span>
          </p>
          <p className="loading-fallback__text text-green-500 font-mono text-sm">Loading…</p>
        </div>
      }>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/javascript-basics/*" element={<JavaScriptBasics />} />
          <Route path="/react-common-tasks/*" element={<ReactCommonTasks />} />
          <Route path="/css-layout-tricks/*" element={<CSSLayoutTricks />} />
          <Route path="/html-structure/*" element={<HTMLStructure />} />
          <Route path="/string-manipulation/*" element={<StringManipulation />} />
          <Route path="/array-operations/*" element={<ArrayOperations />} />
          <Route path="/git-daily-commands/*" element={<GitDailyCommands />} />
          <Route path="/rails/*" element={<RailsPage />} />
          <Route path="/python/*" element={<PythonPage />} />
          <Route path="/typescript/*" element={<TypeScriptPage />} />
          <Route path="/vue/*" element={<VuePage />} />
          <Route path="/object-manipulation/*" element={<ObjectManipulation />} />
          <Route path="/docker-basics/*" element={<DockerPage />} />
          <Route path="/sql-basics/*" element={<SQLBasics />} />
          <Route path="/async-programming/*" element={<AsyncProgramming />} />
          <Route path="/java/*" element={<JavaPage />} />
          <Route path="/csharp/*" element={<CSharpPage />} />
          <Route path="/go/*" element={<GoPage />} />
          <Route path="/nextjs/*" element={<NextJSPage />} />
          <Route path="/tailwind/*" element={<TailwindPage />} />
          <Route path="/nodejs/*" element={<NodeJSPage />} />
          <Route path="/rest-api/*" element={<RestAPIPage />} />
          <Route path="/regex/*" element={<RegexPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
