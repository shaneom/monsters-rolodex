import React, { Component } from 'react';

import { CardList } from './components/card-list/card-list';
import { SearchBox } from './components/search-box/search-box';

import './App.css';

class App extends Component {
  constructor() {
    super();

    this.state = {
      monsters: [],
      searchField: '',
      isLoading: true,
      error: null
    };
  }

  componentDidMount() {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to load monsters. Please try again.');
        }

        return response.json();
      })
      .then(users => {
        if (!Array.isArray(users)) {
          throw new Error('The server returned an unexpected response.');
        }

        this.setState({ monsters: users, isLoading: false });
      })
      .catch(() => {
        this.setState({
          isLoading: false,
          error: 'Unable to load monsters. Please check your connection and try again.'
        });
      });
  }

  handleChange = (e) => {
    this.setState({ searchField: e.target.value });
  }

  render() {
    const { monsters, searchField, isLoading, error } = this.state;
    const filteredMonsters = monsters.filter(monster =>
      monster && typeof monster.name === 'string' &&
      monster.name.toLowerCase().includes(searchField.toLowerCase())
    );

    return (
      <div className="App">
        <h1>Monsters Rolodex</h1>
        <SearchBox
          placeholder="search monsters"
          handleChange={this.handleChange}
        />
        {isLoading && <p role="status">Loading monsters...</p>}
        {error && <p role="alert">{error}</p>}
        {!isLoading && !error && filteredMonsters.length === 0 &&
          <p>No monsters found.</p>}
        {!isLoading && !error &&
          <CardList monsters={filteredMonsters} />}
      </div>
    );
  }
}

export default App;
