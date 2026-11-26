$(document).ready(function() {

    const defaultAnomalies = [
    { 
        id: '#001', 
        name: 'Agent O', 
        date: '2026-06-01', 
        description: 'The whispering radio', 
        threat: 'Medium',
        color: '#ff0000' 
    },
    { 
        id: '#002', 
        name: 'Agent K', 
        date: '2026-06-02', 
        description: 'Missing sector 7', 
        threat: 'High',
        color: '#00ff00' 
    }
];

if ($('.data-table').length > 0) {
    let anomalies = JSON.parse(localStorage.getItem('arg_anomalies')) || defaultAnomalies;
    let tbody = $('.data-table tbody');
    tbody.empty();

    anomalies.forEach(item => {
        tbody.append(`
            <tr>
                <td>${item.id} ${item.name}</td>
                <td>${item.date}</td>
                <td>${item.description}</td>
                <td style="color: ${item.color}; font-weight: bold;">${item.threat}</td>
            </tr>
        `);
    });
}

$('#btn-animate').click(function() {
    $('#secret-box').slideToggle(600);
});

$('#arg-form').submit(function(event) {
    let isValid = true;

    $('input, textarea').removeClass('input-error');
    $('.error-msg').text('');

    let username = $('#username').val().trim();
    if (username === '') {
        $('#username').addClass('input-error');
        $('#err-username').text('The agent name must be added!');
        isValid = false;
    }

    let details = $('#details').val().trim();
    if (details.length < 10) {
        $('#details').addClass('input-error');
        $('#err-details').text('The input has to be atleast 10 characters!');
        isValid = false;
    }

    if (!$('#confirm').is(':checked')) {
        $('#err-confirm').text('You have to confirm that its true!');
        isValid = false;
    }

    if (!isValid) {
        event.preventDefault();
    } else {
        event.preventDefault();

        let newRecord = {
            id: '#' + Math.floor(100 + Math.random() * 900),
            name: username,
            date: $('#event-date').val() || 'N/A',
            description: details,
            threat: $('input[name="threat"]:checked').val(),
            color: $('#anomaly-color').val()
        };

        let anomalies = JSON.parse(localStorage.getItem('arg_anomalies')) || defaultAnomalies;
        
        anomalies.push(newRecord);
        localStorage.setItem('arg_anomalies', JSON.stringify(anomalies));

        alert('Successfully added record into database.');
        window.location.href = 'records.html';
    }
});


        const correctCode = "whisper";

        const inputField = document.getElementById("cipherInput");
        const cipherButton = document.getElementById("cipherButton");
        const secretContent = document.getElementById("secretContent");

        function checkCipher() {

            const userValue = inputField.value.trim().toLowerCase();
            
            if (userValue == correctCode) {
                inputField.style.borderColor = "green";
                secretContent.classList.add("revealed");
                inputField.disabled = true; 
                cipherButton.disabled = true;
            } else {
                inputField.style.borderColor = "red";
            }
        }

        if (cipherButton && inputField) {
            cipherButton.addEventListener("click", checkCipher);
            inputField.addEventListener("keypress", function(event) {
                if (event.key === "Enter") {
                    checkCipher();
                }
            });
        }
});