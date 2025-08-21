import { Component } from 'react'
export default class Exercises01 extends Component {
        state = {
            name: "Đinh Quang Huy"
        }
  render() {
    return (
        <h1>Họ và tên: {this.state.name}</h1>
    )
  }
}
