import './ExpenseItem.css'

function ExpenseItem(props) {
  const expense = props.expense

  function handleEditClick() {
    props.onEditExpense(expense)
  }

  function handleDeleteClick() {
    props.onDeleteExpense(expense.id)
  }

  let itemClassName = 'expense-item'
  if (props.isEditing) {
    itemClassName = 'expense-item expense-item-editing'
  }

  return (
    <div className={itemClassName}>
      <div className="expense-item-info">
        <h3 className="expense-item-title">{expense.title}</h3>
        <p className="expense-item-details">
          <span className="expense-item-category">{expense.category}</span>
          <span className="expense-item-date">{expense.date}</span>
        </p>
      </div>

      <p className="expense-item-amount">₹{expense.amount.toFixed(2)}</p>

      <div className="expense-item-buttons">
        <button type="button" className="expense-item-edit" onClick={handleEditClick}>
          Edit
        </button>
        <button type="button" className="expense-item-delete" onClick={handleDeleteClick}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default ExpenseItem
