
import './App.css'
import Button from './components/Button';
import Heading from './components/Heading'

function App() {
  

  return (
    <>
  <Heading text={"Hello Hedding 1"}/>
  <Button className={"bg-green-300"}btnTxt={"Send Me"}/>
  <Button className={"bg-green-500"}btnTxt={"SignUp"}/>
  <Button className={"underline border-black-400 bg-amber-400"} btnTxt={"Login"}/>
  
    
    </>
  );
}

export default App
