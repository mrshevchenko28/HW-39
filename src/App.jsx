import StatelessComponent from "./components/StatelessComponent.jsx";
import StatefulComponent from "./components/StatefulComponent.jsx";
import pic01 from './assets/pic01.png';
import pic02 from './assets/pic02.png';
import pic03 from './assets/pic03.png';
function App() {
  
  return (
    <>
    <StatelessComponent
    name="Super Dev"
    description="I learn JS and do my best"
    image={pic03}/>
    <StatelessComponent
    name="Super Bowser"
    description="I love Peach"
    image={pic02}/>
    <StatelessComponent
    name="Super Mario"
    description="I hate mushrooms"
    image={pic01}/>
    <StatefulComponent/>
    </>
  )
}

export default App
