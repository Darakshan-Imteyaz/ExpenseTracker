import { useState } from 'react'
import './ExpenseForm.css'

function ExpenseForm(props) {
  let startTitle = ''
  let startAmount = ''
  let startCategory = 'Food'
  let startDate = ''
  if (props.editingExpense !== null) {
    startTitle = props.editingExpense.title
    startAmount = String(props.editingExpense.amount)
    startCategory = props.editingExpense.category
    startDate = props.editingExpense.date
  }

  const [title, setTitle] = useState(startTitle)
  const [amount, setAmount] = useState(startAmount)
  const [category, setCategory] = useState(startCategory)
  const [date, setDate] = useState(startDate)
  const [errorMessage, setErrorMessage] = useState('')

  function clearForm() {
    setTitle('')
    setAmount('')
    setCategory('Food')
    setDate('')
  }

  function validateForm() {
    if (title.trim() === '') {
      return 'Please enter a title.'
    }

    const amountNumber = Number(amount)
    if (amount === '' || isNaN(amountNumber) || amountNumber <= 0) {
      return 'Amount must be a number greater than 0.'
    }

    if (date === '') {
      return 'Please choose a date.'
    }

    return ''
  }

  function handleSubmit(event) {
    event.preventDefault()

    const error = validateForm()
    if (error !== '') {
      setErrorMessage(error)
      return
    }

    if (props.editingExpense !== null) {
      const updatedExpense = {
        id: props.editingExpense.id,
        title: title.trim(),
        amount: Number(amount),
        category: category,
        date: date
      }
      props.onUpdateExpense(updatedExpense)
    } else {
      const newExpense = {
        id: Date.now(),
        title: title.trim(),
        amount: Number(amount),
        category: category,
        date: date
      }
      props.onAddExpense(newExpense)
    }

    setErrorMessage('')
    clearForm()
  }

  function handleCancelClick() {
    props.onCancelEdit()
  }

  let headingText = 'Add Expense'
  let buttonText = 'Add Expense'
  if (props.editingExpense !== null) {
    headingText = 'Edit Expense'
    buttonText = 'Update Expense'
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2 className="expense-form-heading">{headingText}</h2>

      <div className="expense-form-fields">
        <label className="expense-form-label">
          Title
          <input
            type="text"
            value={title}
            placeholder="e.g. Lunch"
            onChange={function (event) { setTitle(event.target.value) }}
          />
        </label>

        <label className="expense-form-label">
          Amount
          <input
            type="number"
            step="0.01"
            value={amount}
            placeholder="e.g. 250"
            onChange={function (event) { setAmount(event.target.value) }}
          />
        </label>

        <label className="expense-form-label">
          Category
          <select
            value={category}
            onChange={function (event) { setCategory(event.target.value) }}
          >
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="expense-form-label">
          Date
          <input
            type="date"
            value={date}
            onChange={function (event) { setDate(event.target.value) }}
          />
        </label>
      </div>

      <div className="expense-form-buttons">
        <button type="submit" className="expense-form-button">{buttonText}</button>
        {props.editingExpense !== null && (
          <button type="button" className="expense-form-cancel" onClick={handleCancelClick}>
            Cancel
          </button>
        )}
      </div>

      {errorMessage !== '' && <p className="expense-form-error">{errorMessage}</p>}
    </form>
  )
}

export default ExpenseForm
