let filterInput = document.querySelector('#filterInput');

// Add event Listener
filterInput.addEventListener('keyup', filterNames)

function filterNames() {
    // Get input value
    let filterValue = document.querySelector('#filterInput').value.toUpperCase();

    //Get names ul
    let ul = document.querySelector('#names');
    //Get li
    let li = ul.querySelectorAll('li.collection-item');

    // Loop through collection items
    for(let i = 0; i<li.length; i++) {
        let a = li[i].getElementsByTagName('a')[0];
        // If it matches
        if(a.innerHTML.toUpperCase().indexOf(filterValue) > -1) {
            li[i].style.display = '';
        }
        else {
            li[i].style.display = 'none';
        }
    }
}