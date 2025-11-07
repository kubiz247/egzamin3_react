import './App.css';
import Miasta from "./miasta";
import {GlassCard} from '@developer-hub/liquid-glass'

function App() {
  return (
    <div className="App">
        <Miasta />
        <div style={{
            position: 'fixed',
            bottom: '400px',
            left: '35%',
            transform: 'translateX(-50%)',
        }}>
            <GlassCard
                displacementScale={100}
                blurAmount={0.01}
                cornerRadius={10}
                padding="8px 16px"
                onClick={() => console.log('Glass button clicked!')}
            >
                <span className="text-white font-medium">Get Started</span>
            </GlassCard>
        </div>
    </div>
  );
}

export default App;
