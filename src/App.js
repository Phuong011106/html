import logo from './logo.svg';
import './App.css';
import MyProfile, { MySubject } from './BaseComponent/MyProfile';
import BaseUseState from './StateHook/BaseUseState';
import Navigation from './Navigation';
import Pets from './Pets';
import Footer from './Footer';

function App() {
  return (
    // <div className="App">
    //   <header className="App-header">
    //     <BaseUseState/>
    //     {/* <MyProfile 
    //       textInfo={"textValue"} 
    //       avatarInfo={{
    //         alt: "ava ava",
    //         src: "https://static.wikia.nocookie.net/powerrangers/images/d/dd/Hakaizer_Gear.png/revision/latest?cb=20230713092043"
    //       }} 
    //     />
    //     <MySubject/> */}

    //   </header>
    // </div>
    <div>
      <Navigation/>
      <Pets/>
      <Footer/>
    </div>
  );
}

export default App;