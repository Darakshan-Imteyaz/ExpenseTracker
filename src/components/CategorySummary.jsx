import './CategorySummary.css'

const categoriesList = ['Food', 'Travel', 'Shopping', 'Bills', 'Other']

function CategorySummary(props) {
  const expensesList = props.expensesList

  let totalAmount = 0
  for (let i = 0; i < expensesList.length; i++) {
    totalAmount = totalAmount + expensesList[i].amount
  }

  const categoryTotals = []
  for (let i = 0; i < categoriesList.length; i++) {
    const categoryName = categoriesList[i]

    let categoryAmount = 0
    for (let j = 0; j < expensesList.length; j++) {
      if (expensesList[j].category === categoryName) {
        categoryAmount = categoryAmount + expensesList[j].amount
      }
    }

    let percentage = 0
    if (totalAmount > 0) {
      percentage = (categoryAmount / totalAmount) * 100
    }

    categoryTotals.push({
      name: categoryName,
      amount: categoryAmount,
      percentage: percentage
    })
  }

  return (
    <div className="category-summary">
      <h2 className="category-summary-heading">Spending by Category</h2>

      {categoryTotals.map(function (category) {
        return (
          <div className="category-row" key={category.name}>
            <div className="category-row-top">
              <span className="category-row-name">{category.name}</span>
              <span className="category-row-amount">
                ₹{category.amount.toFixed(2)} ({category.percentage.toFixed(0)}%)
              </span>
            </div>
            <div className="category-bar">
              <div
                className={'category-bar-fill category-bar-' + category.name.toLowerCase()}
                style={{ width: category.percentage + '%' }}
              ></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default CategorySummary
