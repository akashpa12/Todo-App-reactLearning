import React, { Component } from 'react'
import './todoapp.css'
class TodoApp extends Component {

    state = {
        input: "",
        items: [],
        editText: "",
        editIndex: null,
    }



    handleChange = (event) => {
        this.setState({
            input: event.target.value
        })

    }

    storeItems = (event) => {
        event.preventDefault();
        const { input } = this.state;

        this.setState({
            items: [...this.state.items, input],
            input: ""
        })
    }
    deleteItem = (indexs) => {
        this.setState({
            items: this.state.items.filter((data, index) => index !== indexs)
        })
    }

    handleEditChange = (event) => {
        this.setState({
            editText: event.target.value,
        })
        console.log(this.setState)
    }
    saveEdit = () => {
        const { items, editText, editIndex } = this.state;
        const updatedItems = [...items];
        updatedItems[editIndex] = editText;

        this.setState({
            items: updatedItems,
            editIndex: null,
            editText: "",
        })
        console.log(items)
    }
    startEdit = (index, currentText) => {
        this.setState({
            editIndex: index,
            editText: currentText
        })
    }


    render() {
        const { input, items, editText, editIndex } = this.state
        console.log(items)
        return (
            <div className='todo-container'>
                <form className='input-sec' onSubmit={this.storeItems}>
                    <h1>Todo App</h1>
                    <input type="text" value={input} onChange={this.handleChange} placeholder='Enter Items...' />
                </form>
                <ul>
                    {items.map((data, index) => (
                        <li key={index}>
                            {editIndex === index ? (
                                <div>
                                    <input className='edit-input' type='text' value={editText} onChange={this.handleEditChange} placeholder='edit the text...' />
                                    <button onClick={this.saveEdit} className='save-btn'>Save</button>
                                </div>
                            ) : (
                                <>
                                    {data}
                                    <i className="fa-solid fa-pen" onClick={()=>this.startEdit(index, data)}></i>
                                    <i className='fas fa-trash-alt' onClick={() => this.deleteItem(index)}>

                                    </i>
                                </>
                            )}
                        </li>
                    ))}

                </ul>
            </div>
        )
    }
}

export default TodoApp;