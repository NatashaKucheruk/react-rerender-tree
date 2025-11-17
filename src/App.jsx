import React, { useState } from "react";
import RenderBox from "./RenderBox.jsx";

function Level3Top({ count }) {
  return (
    <RenderBox name="Level 3 (top state)">
      <p>L-s Count: {count}</p>
    </RenderBox>
  );
}

function Level2Top({ count }) {
  return (
    <RenderBox name="Level 2 (top state)">
      <Level3Top count={count} />
    </RenderBox>
  );
}

function Level1Top({ count }) {
  return (
    <RenderBox name="Level 1 (top state)">
      <Level2Top count={count} />
    </RenderBox>
  );
}

function AppWithTopState() {
  const [count, setCount] = useState(0);

  return (
    <RenderBox name="AppWithTopState (at top level)">
      <p>
        Button level, State <code>count</code>
      </p>
      <button onClick={() => setCount((c) => c + 1)}>
        ++count: {count}
      </button>

      <Level1Top count={count} />

      <p className="note">
        <code>renders</code> in Level 1, Level 2, Level 3
        <code>count</code>.
      </p>
    </RenderBox>
  );
}

function LeafWithLocalState() {
  const [count, setCount] = useState(0);

  return (
    <RenderBox name="LeafWithLocalState (листок зі станом)">
      <p>Local state: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>
        ++ count: {count}
      </button>

    </RenderBox>
  );
}

function Level3Leaf() {
  return (
    <RenderBox name="Level 3 (-state)">
      <LeafWithLocalState />
    </RenderBox>
  );
}

function Level2Leaf() {
  return (
    <RenderBox name="Level 2 (-state)">
      <Level3Leaf />
    </RenderBox>
  );
}

function Level1Leaf() {
  return (
    <RenderBox name="Level 1 (-state)">
      <Level2Leaf />
    </RenderBox>
  );
}

function AppWithLeafState() {
  return (
    <RenderBox name="AppWithLeafState (+state)">
      <p>
        Top level(-state)
      </p>

      <Level1Leaf />
    </RenderBox>
  );
}

export default function App() {
  return (
    <div className="app-root">
      <h1>Rendering in tree components</h1>
      <p className="intro">
        Difference:
        <br />
        <strong>1)</strong> Top of tree
        <br />
        <strong>2)</strong> Leaf.
      </p>

      <div className="two-columns">
        <div>
          <h2>version1</h2>
          <AppWithTopState />
        </div>
        <div>
          <h2>version2</h2>
          <AppWithLeafState />
        </div>
      </div>
    </div>
  );
}
