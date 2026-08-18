class Notes extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            newNote: '',
            notes: []
        };

        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleAddNote = this.handleAddNote.bind(this);
        this.handleClearNotes = this.handleClearNotes.bind(this);
        this.handleShowAllNotes = this.handleShowAllNotes.bind(this);
    }

    handleInputChange(event) {
        this.setState({
            newNote: event.target.value
        });
    }

    handleAddNote() {

        if (this.state.newNote.trim() === '') {
            return;
        }

        const note = {
            text: this.state.newNote,
            date: new Date().toLocaleString()
        };

        this.setState({
            notes: [...this.state.notes, note],
            newNote: ''
        });
    }

    handleClearNotes() {
        this.setState({
            notes: []
        });
    }

    handleShowAllNotes() {

        const allNotes = this.state.notes
            .map(note => note.text)
            .join('\n');

        alert(allNotes);
    }

    render() {

        return (
            <div>

                <h1>Stick Notes</h1>

                <input
                    type="text"
                    value={this.state.newNote}
                    onChange={this.handleInputChange}
                />

                <button onClick={this.handleAddNote}>
                    Add note
                </button>

                <button onClick={this.handleClearNotes}>
                    Clear notes
                </button>

                <button onClick={this.handleShowAllNotes}>
                    Show all notes
                </button>

                <div>
                    {this.state.notes.map((note, index) => (
                        <div key={index}>

                            <p>{note.text}</p>

                            <p>{note.date}</p>

                        </div>
                    ))}
                </div>

            </div>
        );
    }
}

ReactDOM.render(
    <Notes />,
    document.getElementById('root')
);