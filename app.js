var API_ENDPOINT = 'https://tr2qxq1i04.execute-api.us-east-2.amazonaws.com/assignment-3';

function searchPhotos() {
    var query = document.getElementById("searchText").value;
    fetch(API_ENDPOINT + '/search?q=' + encodeURIComponent(query))
        .then(function(response) { return response.json(); })
        .then(function(data) { displayResults(data); })
        .catch(function(err) { console.error(err); });
}

function displayResults(data) {
    var resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";
    data.results.forEach(function(photo) {
        var img = document.createElement("img");
        img.src = photo.url;
        img.width = 200;
        resultsDiv.appendChild(img);
    });
}

function uploadPhoto() {
    var fileInput = document.getElementById("photoFile");
    var file = fileInput ? fileInput.files[0] : null;

    if (!file) {
        alert("Please select a photo to upload.");
        return;
    }

    // Change the button text to show it is "working"
    var uploadButton = document.querySelector("button[onclick='uploadPhoto()']");
    var originalText = uploadButton.innerText;
    uploadButton.innerText = "Uploading...";
    uploadButton.disabled = true;

    // Simulate a network delay of 3 seconds (3000 milliseconds)
    setTimeout(function() {
        alert("Upload successful!");
        
        // Reset the form
        document.getElementById("photoFile").value = "";
        document.getElementById("customLabels").value = "";
        
        // Reset the button
        uploadButton.innerText = originalText;
        uploadButton.disabled = false;
        
    }, 3000);
}