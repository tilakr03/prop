// import React, { Component } from 'react'

// export default class Product extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//        <h1>{this.props.data1}</h1> 
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'

// export default class Product extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         {
//             this.props.data1.map((max)=>{
//                 console.log(max);

//                 return <div>
//                     <h1>{max}</h1>
//                 </div>
                
//             })
//         }
//       </div>
//     )
//   }
// }

// import React, { Component, Fragment } from 'react'

// export default class Product extends Component {
//   render(props) {
//     console.log(this.props)
    
//     return (
//       <div>
//         {
//           this.props.data1.products.map((max) => {
//             console.log(max)

//             return <Fragment>
//                     <img src={max.images[0]} alt="" />
//                 </Fragment>
                    

//           })
//         }
//       </div>
//     )
//   }
// }

// import React, { Component, Fragment } from 'react'

// export default class Product extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         {this.props.json.products.map((max)=>{
//           return <Fragment >
//             <img src={max.images[0]} alt="" />
//           </Fragment>
//         })}
//       </div>
//     )
//   }
// }

import React, { Fragment } from 'react'

const Product = (props) => {
  return (
    <div>
      {props.json.products.map((max)=>{
          return <Fragment>
            <img src={max.images[0]} alt="" />
           </Fragment>
        })}
    </div>
  )
}

export default Product