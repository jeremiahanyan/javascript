var form = document.getElementById('addFrom');
var itemList = document.getElementById('items');
var filter = document.getElementById('filter');

// Form Submit //
form.addEventListener('submit', addItem);
itemList.addEventListener('click', removeItem)
filter.addEventListener('keyup', filterItems)

// Add Item
function addItem(e) {
    e.preventDefault();

    //Get input value
    var newItem = document.getElementById('item').value;

    // Create new li
    var li = document.createElement('li');
    //Add class
    li.className = 'list-group-item';
    //Add text node with input value
    li.appendChild(document.createTextNode(newItem));

    //Create delete button
    var deleteBtn = document.createElement('button');

    //Add classes to del button
    deleteBtn.className ='btn btn-danger btn-sm float-right delete';
    //Append text node
    deleteBtn.appendChild(document.createTextNode('X'));

    li.appendChild(deleteBtn);

    itemList.appendChild(li);
    console.log('sent')
}

function removeItem() {
    if(e.target.classList.contains('delete')) {
        if(confirm('Are you sure')) {
            var li = e.target.parentElement;
            itemList.removeChild(li);
        }
    }
}

function filterItems() {
    // Convert text to lowercase
    var text = e.target.value.lowerCase();
    //get all li elements
    var items = itemList.getElementsByTagName('li');
    //Convert to an array
    Array.from(items).forEach(function(item) {
        var itemName = item.firstChild.textContent;
        if(itemName.toLowerCase().indexOf(text) != -1) {

        }
    })
}