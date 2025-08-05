import React, { Component } from 'react'
import Cart from './Cart'


export default class App extends Component {
  constructor(){
    super()
    this.name="tilak"
  }

  render(){
    return(
        <div>
          <Cart dinga={this.name}></Cart>
            
        </div>
    )
  }

}

// import React, { Component } from 'react'
// import Cart from './Cart'


// export default class App extends Component {
//   constructor(){
//     super()

//     this.data="dingi"

//   }
//   render() {
//     return (
//       <div>
//        <Cart dat={this.data}></Cart>
//       </div>
//     )
//   }
// }


// import React, { Component } from 'react'
// import Cart from './Cart'

// export default class App extends Component {
//   render() {
//     return (
//       <div>
//            <Cart data={{name:"darshan",age:25,place:"banglore"}}></Cart>
//       </div>
//     )
//   }
// }


// import React, { Component } from 'react'
// import Cart from './Cart'

// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <Cart data={["banglore","mysore","sakleshpur","Tiptur"]}></Cart>
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'
// import Cart from './Cart'
// import JSON from './data.json'

// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <Cart data={JSON}></Cart>
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'
// import Product from './Product'
// import Cart from './Cart'
// import Data from './Data'
// import JSON from './data.json'

// export default class App extends Component {
//   render() {
//     return (
//       <div>

//         <Data comp={<Cart comp1={<Product json={JSON}></Product>}></Cart>}></Data>
//       </div>
//     )
//   }
// }

//---------------------------------------FBC------------------------------------------------------

// import React from 'react'
// import Cart from './Cart'
// import Data from './Data'
// import Product from './Product'

// const App = () => {
//   return (
//     <div>
    
//       <Data comp={<Cart comp1={<Product json={JSON}></Product>}></Cart>}></Data>
//     </div>
//   )
// }

// export default App

// import React, { Component } from 'react'

// export default class App extends Component {
//   constructor(){
//     super()

//     this.state={
//       name:"javascript"
//     }
//   }

//   handleChange=()=>{
//     this.setState({name:"react.js"})
//   }
//   render() {
//     return (
//       <div>
//         <h1>{this.state.name}</h1>
//         <button onClick={this.handleChange}>Click</button>
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'

// export default class App extends Component {
//   constructor(){
//     super()

//     this.state={
//       count:0
//     }
//   }

//   handleIncreement=()=>{
//     this.setState({count:this.state.count+1})
//   }

//   handleDecrement = () => {
//     this.setState({ count: this.state.count - 1 });
//   };

//    getBackgroundColor = () => {
//     const { count } = this.state;
//     if (count > 10) return 'yellow';
//     if (count > 5) return 'blue';
//     if (count > 0) return 'red';
//     return 'white';
//   };

//   render() {

//     return (
//       <div
//         style={{
//           backgroundColor: this.getBackgroundColor(),
//           height: '100vh',
//           textAlign: 'center',
//           paddingTop: '50px',
//         }}
//       >
//          <h1>{this.state.count}</h1>
//         <button onClick={this.handleIncreement}>Increement</button>
//          <button onClick={this.handleDecrement}>Decrement</button>
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react';
// import ON from './images/on.png';
// import OFF from './images/off.png';

// export default class App extends Component {
//   constructor() {
//     super();
//     this.state = {
//       bulb: OFF
//     };
//   }

//   turnOn = () => {
//     this.setState({ bulb: ON });
//   };

//   turnOff = () => {
//     this.setState({ bulb: OFF });
//   };

//   render() {
//     return (
//       <div style={{ textAlign: 'center', paddingTop: '50px' }}>
//         <img src={this.state.bulb} alt="Bulb" width="200" />
//         <br />
//         <button onClick={this.turnOn}>ON</button>
//         <button onClick={this.turnOff} >OFF</button>
//       </div>
//     );
//   }
// }

import React, { Component } from 'react'
import ON from "./images/on.png"
import OFF from "./images/off.png"

export default class App extends Component {

  constructor(){
      super()

      this.state={
        bulb:OFF
      }
  }

  handleBulb = () => {
    if (this.state.bulb === OFF) {
      this.setState({ bulb: ON });
    } else {
      this.setState({ bulb: OFF });
    }
  }

  render() {
    return (
      <div style={{ textAlign: 'center', paddingTop: '50px' }}>
        <img src={this.state.bulb} alt="Bulb" width="200" />
        <br />
        <button onClick={this.handleBulb}>ON/OFF</button>
      </div>
    );
  }
}



