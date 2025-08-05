import React, { Component } from 'react'

export default class Cart extends Component {
  render(props) {
    console.log(this.props);
    
    return (
      <div>
        <h1>{this.props.dinga}</h1>
      </div>
    )
  }
}

// import React, { Component } from 'react'
// import Product from './Product'

// export default class Cart extends Component {
//   render(props) {
//       console.log(this.props.dat);
      
//     return (
//       <div>
//         <Product data1={this.props.dat}></Product>
  
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'

// export default class Cart extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         <h1>{this.props.data.name}</h1>
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'
// import Product from './Product';


// export default class Cart extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         <Product data1={this.props.data}></Product>
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'
// import Product from './Product'

// export default class Cart extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         <Product data1={this.props.data}></Product>
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'

// export default class Cart extends Component {
//   render() {
//     return (
//       <div>
//         {
//           this.props.comp1
//         }
//       </div>
//     )
//   }
// }

import React from 'react'

const Cart = (props) => {
  console.log(props);
  
  return (
    <div>
      <h1>{props.comp1}</h1>
    </div>
  )
}

export default Cart