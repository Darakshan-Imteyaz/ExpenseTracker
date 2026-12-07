import ExpenseItem from './ExpenseItem.jsx'
import './ExpenseList.css'

function ExpenseList(props) {
  if (props.expensesList.length === 0) {
    return (
      <div className="expense-list">
        <h2 className="expense-list-heading">Expenses</h2>
        <p className="expense-list-empty">{props.emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="expense-list">
      <h2 className="expense-list-heading">Expenses</h2>
      <div className="expense-list-items">
        {props.expensesList.map(function (expense) {
          let isEditing = false
          if (props.editingExpense !== null && props.editingExpense.id === expense.id) {
            isEditing = true
          }

          return (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              isEditing={isEditing}
              onEditExpense={props.onEditExpense}
              onDeleteExpense={props.onDeleteExpense}
            />
          )
        })}
      </div>
    </div>
  )
}

export default ExpenseList
