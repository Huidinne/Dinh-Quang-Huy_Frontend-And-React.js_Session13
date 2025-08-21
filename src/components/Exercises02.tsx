import { Component } from "react";

export default class Exercise02 extends Component {
  state = {
    id: 1,
    name: "Đinh Quang Huy",
    dob: "04/03/2006",
    address: "Hưng Yên",
  };

  render() {
    const { id, name, dob, address } = this.state;

    return (
      <div style={{ padding: "20px" }}>
        <h2>Thông tin cá nhân</h2>
        <p>
          <b>id:</b> {id}
        </p>
        <p>
          <b>Tên:</b> {name}
        </p>
        <p>
          <b>Ngày sinh:</b> {dob}
        </p>
        <p>
          <b>Địa chỉ:</b> {address}
        </p>
      </div>
    );
  }
}
