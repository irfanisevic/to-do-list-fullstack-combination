import { useState, useEffect } from 'react'

function App() {
  const [items, setItems] = useState([])
  const [newItem, setNewItem] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => {
    fetch('http://localhost:3000/items')
      .then(res => res.json())
      .then(data => setItems(data))
  }, [])

  const addItem = () => {
    fetch('http://localhost:3000/items', {
      method: 'post',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({ name: newItem })
    })
      .then(res => res.json())
      .then(data => {

        setItems(prev => [...prev, data])
        setNewItem('')
      })
  }

  const deleteItem = (id) => {
    fetch(`http://localhost:3000/items/${id}`, {
      method: 'delete'
    })
      .then(() => {
        setItems(prev => prev.filter(item => item.id !== id))
      })
  }

  const updateItem = (id) => {
    fetch(`http://localhost:3000/items/${id}`, {
      method: 'put',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({ name: editText })
    })
      .then(res => res.json())
      .then(updated => {

        setItems(prev =>
          prev.map(item =>
            item.id === id ? updated : item
          )
        )

        setEditingId(null)
        setEditText('')
      })
  }

  return (
    <div className='container mt-5'>
      <h1 className='mb-4'>my items</h1>

      <div className='input-group mb-4'>


        <input className='form-control'
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />

        <button
          className='btn btn-primary'
          onClick={addItem}
        >
          add item
        </button>
      </div>

      <ul className='list-group'>
        {items.map(item => (
          <li key={item.id}
            className='list-group-item d-flex justify-content-between align-items-center'>

            {editingId === item.id ? (
              <div className='d-flex gap-2 w-100'>


                <input
                  className='form-control'
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button
                  className='btn btn-success'
                  onClick={() => updateItem(item.id)}
                >
                  save
                </button>
              </div>

            ) : (
              <>
                <span>{item.name}</span>

                <div className='d-flex gap-2'>



                  <button
                    className='btn btn-warning btn-sm'
                    onClick={() => {
                      setEditingId(item.id)
                      setEditText(item.name)
                    }}>
                    edit
                  </button>
                  <button
                    className='btn btn-danger btn-sm'
                    onClick={() => deleteItem(item.id)}>
                    delete
                  </button>
                </div>
              </>
            )}

          </li>
        ))}
      </ul>


    </div>
  )
}

export default App
