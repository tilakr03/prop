// import React, { Component } from 'react'

// export default class Data extends Component {
//   render(props) {
// console.log(this.props);
    
//     return (
//       <div>
//         {this.props.comp}
//       </div>
//     )
//   }
// }

import React from 'react'

const Data = (props) => {
  return (
    <div>
      {props.comp}
    </div>
  )
}

export default Data