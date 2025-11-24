import './App.css'
import Card from './components/Card/Card.tsx'
const ranksArray = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A' ];
const App = () => {
     return (
   <>
       {ranksArray.map(rank => (
           <Card key={rank} rank={rank} suit="hearts" />
       ))}
   </>
  )
};

export default App
