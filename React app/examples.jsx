import { useState } from 'react';
import TabButton from './tabButton';

export default function Examples() {
  // State moved here (local to Examples)
  const [selectedTab, setSelectedTab] = useState();

  function handleSelect(tab) {
    setSelectedTab(tab);
  }

  return (
    <>
      <menu>
        <TabButton onClick={() => handleSelect('components')}>
          Components
        </TabButton>

        <TabButton onClick={() => handleSelect('jsx')}>
          JSX
        </TabButton>

        <TabButton onClick={() => handleSelect('props')}>
          Props
        </TabButton>

        <TabButton onClick={() => handleSelect('state')}>
          State
        </TabButton>
      </menu>

      {/* Conditional rendering */}
      {!selectedTab && <p>Please select a topic.</p>}

      {selectedTab === 'components' && (
        <p>Components let you split UI into reusable pieces.</p>
      )}

      {selectedTab === 'jsx' && (
        <p>JSX lets you write HTML-like code in JavaScript.</p>
      )}

      {selectedTab === 'props' && (
        <p>Props are used to pass data between components.</p>
      )}

      {selectedTab === 'state' && (
        <p>State allows components to manage dynamic data.</p>
      )}
    </>
  );
}