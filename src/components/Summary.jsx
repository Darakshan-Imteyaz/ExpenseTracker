import './Summary.css'

function Summary(props) {
  const expensesList = props.expensesList

  let totalAmount = 0
  let highestExpense = null
  for (let i = 0; i < expensesList.length; i++) {
    const expense = expensesList[i]
    totalAmount = totalAmount + expense.amount

    if (highestExpense === null || expense.amount > highestExpense.amount) {
      highestExpense = expense
    }
  }

  let highestText = '₹0.00'
  let highestTitle = 'No expenses'
  if (highestExpense !== null) {
    highestText = '₹' + highestExpense.amount.toFixed(2)
    highestTitle = highestExpense.title
  }

  return (
    <div className="summary">
      <div className="summary-card summary-card-total">
        <p className="summary-label">Total Spent</p>
        <p className="summary-value">₹{totalAmount.toFixed(2)}</p>
      </div>

      <div className="summary-card summary-card-count">
        <p className="summary-label">Number of Expenses</p>
        <p className="summary-value">{expensesList.length}</p>
      </div>

      <div className="summary-card summary-card-highest">
        <p className="summary-label">Highest Expense</p>
        <p className="summary-value">{highestText}</p>
        <p className="summary-note">{highestTitle}</p>
      </div>
    </div>
  )
}

export default Summary
