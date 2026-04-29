import React, { useState, useEffect, useRef, useCallback } from 'react';

const NodeItem = React.memo(({ node, totalPoints, onClick, onClear }) => {
  const [countdown, setCountdown] = useState(3.0);
  const isFading = node.status === 'fading';

  useEffect(() => {
    let interval;
    if (isFading) {
      const startTime = Date.now();
      interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const timeLeft = Math.max(0, 3000 - elapsed) / 1000;
        setCountdown(timeLeft);

        if (timeLeft === 0) {
          clearInterval(interval);
          onClear(node.id);
        }
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isFading, node.id, onClear]);

  if (node.status === 'cleared') return null;

  return (
    <div
      onClick={() => onClick(node.id)}
      style={{
        position: 'absolute',
        left: `${node.x}%`,
        top: `${node.y}%`,
        width: '45px',
        height: '45px',
        borderRadius: '50%',
        border: '1px solid black',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: isFading ? '#e07a5f' : 'white',
        color: isFading ? 'white' : 'black',
        opacity: isFading ? 0 : 1,
        transition: isFading ? 'opacity 3s linear, background-color 0.1s' : 'none',
        cursor: isFading ? 'default' : 'pointer',
        userSelect: 'none',
        zIndex: totalPoints - node.id,
      }}
    >
      <span style={{ fontSize: '14px', fontWeight: 'bold' }}>{node.id}</span>
      {isFading && (
        <span style={{ fontSize: '10px' }}>{countdown.toFixed(1)}s</span>
      )}
    </div>
  );
});

//phase 2

const App = () => {
  const [pointsInput, setPointsInput] = useState(5); 
  const [nodes, setNodes] = useState([]);
  const [nextExpected, setNextExpected] = useState(1);
  const [time, setTime] = useState(0);
  const [status, setStatus] = useState("LET'S PLAY");
  const [isAutoPlay, setIsAutoPlay] = useState(false);

  const timerRef = useRef(null);
  const startTimeRef = useRef(0);
  const lastAutoClickTimeRef = useRef(0);

  const nodesRef = useRef(nodes);
  useEffect(() => { nodesRef.current = nodes; }, [nodes]);

  const nextExpectedRef = useRef(nextExpected);
  useEffect(() => { nextExpectedRef.current = nextExpected; }, [nextExpected]);

  const statusRef = useRef(status);
  useEffect(() => { statusRef.current = status; }, [status]);

  const isAutoPlayRef = useRef(isAutoPlay);
  useEffect(() => { isAutoPlayRef.current = isAutoPlay; }, [isAutoPlay]);

  const pointsInputRef = useRef(pointsInput);
  useEffect(() => { pointsInputRef.current = pointsInput; }, [pointsInput]);


  const startGame = () => {
    setStatus("LET'S PLAY");
    setTime(0);
    setNextExpected(1);
    setIsAutoPlay(false);
    clearInterval(timerRef.current);
    lastAutoClickTimeRef.current = Date.now();

    const newNodes = [];
    for (let i = 1; i <= pointsInput; i++) {
      newNodes.push({
        id: i,
        x: Math.random() * 91, 
        y: Math.random() * 91,
        status: 'active', 
      });
    }
    setNodes(newNodes);
    startTimeRef.current = Date.now();

    timerRef.current = setInterval(() => {
      const now = Date.now();
      setTime((now - startTimeRef.current) / 1000);

      if (isAutoPlayRef.current && statusRef.current === "LET'S PLAY") {
        if (now - lastAutoClickTimeRef.current >= 1000) {
          const targetId = nextExpectedRef.current;
          if (targetId <= pointsInputRef.current) {
            handleNodeClick(targetId);
          }
        }
      }
    }, 100);
  };

  const handleNodeClick = useCallback((id) => {
    if (statusRef.current !== "LET'S PLAY") return;

    lastAutoClickTimeRef.current = Date.now();
    const clickedNode = nodesRef.current.find(n => n.id === id);
    if (clickedNode && clickedNode.status === 'fading') return;

    if (id === nextExpectedRef.current) {
      setNextExpected((prev) => prev + 1);
      setNodes((prevNodes) =>
        prevNodes.map((n) => (n.id === id ? { ...n, status: 'fading' } : n))
      );
    } else {
      setStatus("GAME OVER");
      clearInterval(timerRef.current);
    }
  }, []);

  const handleNodeClear = useCallback((id) => {
    setNodes((prevNodes) =>
      prevNodes.map((n) => (n.id === id ? { ...n, status: 'cleared' } : n))
    );
  }, []);

  const toggleAutoPlay = () => {
    setIsAutoPlay((prev) => {
      if (!prev) lastAutoClickTimeRef.current = Date.now();
      return !prev;
    });
  };

  useEffect(() => {
    if (nodes.length > 0 && nodes.every((n) => n.status === 'cleared')) {
      setStatus("ALL CLEARED");
      clearInterval(timerRef.current);
    }
  }, [nodes]);

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const isPlaying = status === "LET'S PLAY" && nodes.length > 0;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '600px' }}>
      <h2 style={{
        color: status === 'GAME OVER' ? 'red' : status === 'ALL CLEARED' ? 'green' : 'black',
        margin: '0 0 20px 0'
      }}>
        {status}
      </h2>

      <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
        <span style={{ width: '60px' }}>Points:</span>
        <input
          type="number"
          value={pointsInput}
          onChange={(e) => setPointsInput(Number(e.target.value))}
          style={{ width: '100px', padding: '4px' }}
        />
      </div>

      <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
        <span style={{ width: '60px' }}>Time:</span>
        <span>{time.toFixed(1)}s</span>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={startGame} style={{ padding: '5px 20px', cursor: 'pointer' }}>
          {!isPlaying ? 'Play' : 'Restart'}
        </button>
        {isPlaying && (
          <button
            onClick={toggleAutoPlay}
            style={{
              padding: '5px 20px',
              cursor: 'pointer',
              backgroundColor: isAutoPlay ? '#e07a5f' : '#f0f0f0',
              color: isAutoPlay ? 'white' : 'black',
              border: '1px solid #777'
            }}
          >
            Auto Play {isAutoPlay ? 'ON' : 'OFF'}
          </button>
        )}
      </div>

      <div
        style={{
          position: 'relative',
          width: '500px',
          height: '500px',
          border: '2px solid black',
          backgroundColor: '#fff',
          overflow: 'hidden',
          marginBottom: '10px'
        }}
      >
        {nodes.map((node) => (
          <NodeItem
            key={node.id}
            node={node}
            totalPoints={pointsInput}
            onClick={handleNodeClick}
            onClear={handleNodeClear}
          />
        ))}
      </div>

      <div>
        <span>Next: {nextExpected <= pointsInput ? nextExpected : ''}</span>
      </div>
    </div>
  );
};

export default App;