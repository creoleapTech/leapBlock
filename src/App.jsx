import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import SelectionScreen from './components/SelectionScreen';
import JuniorBlocks from './pages/JuniorBlocks';

import Blocks from './pages/Blocks';
import PyEditor from './pages/PyEditor';
import BlocklyEditor from './components/BlocklyEditor';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is already authenticated
    const token = localStorage.getItem('authToken');
    setIsAuthenticated(!!token);
  }, []);

  const handleAuthenticated = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <SelectionScreen
              onAuthenticated={handleAuthenticated}
              onLogout={handleLogout}
              isAuthenticated={isAuthenticated}
            />
          }
        />
        <Route
          path="/junior-blocks"
          element={<JuniorBlocks isAuthenticated={isAuthenticated} />}
        />
        <Route
          path="/junior-blocks-exact"
          element={<JuniorBlocks isAuthenticated={isAuthenticated} />}
        />
        <Route
          path="/blocks"
          element={<Blocks isAuthenticated={isAuthenticated} />}
        />
        <Route
          path="/py-editor"
          element={<PyEditor isAuthenticated={isAuthenticated} />}
        />
        <Route
          path="/blockly-editor"
          element={<BlocklyEditor />}
        />
      </Routes>
    </Router>
  );
}

export default App;
