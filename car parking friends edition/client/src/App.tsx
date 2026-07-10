import { useGameStore } from './store/gameStore';
import { MainMenu } from './screens/MainMenu';
import { Garage } from './screens/Garage';
import { LevelSelect } from './screens/LevelSelect';
import { GameScreen } from './screens/GameScreen';
import { MultiplayerLobby } from './screens/MultiplayerLobby';
import { MultiplayerGameScreen } from './screens/MultiplayerGameScreen';

export default function App() {
  const screen = useGameStore((s) => s.screen);

  switch (screen) {
    case 'menu':
      return <MainMenu />;
    case 'garage':
      return <Garage />;
    case 'levels':
      return <LevelSelect />;
    case 'game':
      return <GameScreen />;
    case 'multiplayer':
      return <MultiplayerLobby />;
    case 'multiplayerGame':
      return <MultiplayerGameScreen />;
    default:
      return <MainMenu />;
  }
}
