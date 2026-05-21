import React, { Component } from "react";
import MovieService from "../services/MovieService";
class ListComponents extends Component {
  constructor(props) {
    super(props);
    this.state = {
      items: [],
    };
  }
  componentDidMount() {
    MovieService.getAll().then((res) => {
      this.setState({ items: res.data });
    });
  }
  deleteItem(id) {
    MovieService.delete(id).then((res) => {
      this.setState({
        items: this.state.items.filter((item) => item.id !== id),
      });
    });
  }
  render() {
    return (
      <div className="container mt-4">
        <h2 className="text-center">Movie Management App</h2>
        <table className="table table-bordered">
          <thead>
            15
            <tr>
              <th>ID</th>
              <th>Movie Name</th>
              <th>Director Name</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {this.state.items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.movieName}</td>
                <td>{item.directorName}</td>
                <td>{item.rating}</td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => this.deleteItem(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
export default ListComponents;
