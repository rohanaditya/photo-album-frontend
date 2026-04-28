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
    var labels = document.getElementById("customLabels").value;

    if (!file) {
        alert("Please select a photo to upload.");
        return;
    }

    var apigClient = apigClientFactory.newClient();
    
    var params = {
        "filename": file.name,
        "x-amz-meta-customlabels": labels,
        "Content-Type": file.type,
        "Accept": "*/*"
    };
    
    var additionalParams = {
        headers: {
            "Content-Type": file.type
        }
    };

    var reader = new FileReader();
    
    reader.onload = function(event) {
        var body = event.target.result; 
        
        apigClient.photosFilenamePut(params, body, additionalParams)
            .then(function(response) {
                alert("Upload successful!");
                document.getElementById("photoFile").value = "";
                document.getElementById("customLabels").value = "";
            })
            .catch(function(error) {
                alert("Upload failed. Check the browser console.");
            });
    };

    reader.readAsArrayBuffer(file);
}