let selectedParty = null;
let votes = {
    'PPP': 0,
    'PTI': 0,
    'PML-N': 0,
    'JUI-F': 0
};

const cnicInput = document.getElementById('cnicInput');
const ageInput = document.getElementById('ageInput');

cnicInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length > 5) {
        value = value.slice(0, 5) + '-' + value.slice(5);
    }
    if (value.length > 13) {
        value = value.slice(0, 13) + '-' + value.slice(13);
    }
    e.target.value = value.slice(0, 15);
});

function validateAndProceed() {
    const cnicError = document.getElementById('cnicError');
    const ageError = document.getElementById('ageError');
    let isValid = true;

    const cnic = cnicInput.value.replace(/[^0-9]/g, '');
    if (cnic.length !== 13) {
        cnicError.classList.add('show');
        cnicInput.classList.add('invalid');
        isValid = false;
    } else {
        cnicError.classList.remove('show');
        cnicInput.classList.remove('invalid');
    }

    const age = parseInt(ageInput.value);
    if (isNaN(age) || age < 18 || age <= 17) {
        ageError.classList.add('show');
        ageInput.classList.add('invalid');
        isValid = false;
    } else {
        ageError.classList.remove('show');
        ageInput.classList.remove('invalid');
    }

    if (isValid) {
        switchPage('verificationPage', 'votingPage');
    }
}

const partyItems = document.querySelectorAll('.party-item');
partyItems.forEach(item => {
    item.addEventListener('click', function() {
        partyItems.forEach(p => p.classList.remove('selected'));
        this.classList.add('selected');
        selectedParty = this.getAttribute('data-party');
    });
});

function castVote() {
    if (!selectedParty) {
        alert('Please select a party before submitting your vote.');
        return;
    }

    votes[selectedParty]++;
    document.getElementById('votedParty').textContent = selectedParty;
    updateResultsDisplay();
    switchPage('votingPage', 'successPage');
}

function showResults() {
    switchPage('successPage', 'resultsPage');
}

function updateResultsDisplay() {
    document.getElementById('pppCount').textContent = votes['PPP'];
    document.getElementById('ptiCount').textContent = votes['PTI'];
    document.getElementById('pmlnCount').textContent = votes['PML-N'];
    document.getElementById('juifCount').textContent = votes['JUI-F'];
    
    const total = votes['PPP'] + votes['PTI'] + votes['PML-N'] + votes['JUI-F'];
    document.getElementById('totalCount').textContent = total;
}

function switchPage(currentPage, nextPage) {
    document.getElementById(currentPage).classList.add('hidden');
    document.getElementById(nextPage).classList.remove('hidden');
}