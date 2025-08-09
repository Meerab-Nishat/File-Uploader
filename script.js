const dropArea = document.getElementById('drop-area');
const fileInput = document.getElementById('fileElem');
const gallery = document.getElementById('gallery');

['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
  dropArea.addEventListener(eventName, preventDefaults, false)
});

function preventDefaults(e) {
  e.preventDefault();
  e.stopPropagation();
}
['dragenter', 'dragover'].forEach(eventName => {
  dropArea.addEventListener(eventName, () => dropArea.classList.add('highlight'), false);
});

['dragleave', 'drop'].forEach(eventName => {
  dropArea.addEventListener(eventName, () => dropArea.classList.remove('highlight'), false);
});

dropArea.addEventListener('drop', handleDrop, false);
dropArea.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
  handleFiles(fileInput.files);
});

function handleDrop(e) {
  let dt = e.dataTransfer;
  let files = dt.files;
  handleFiles(files);
}
function handleFiles(files) {
  [...files].forEach(previewFile);
}
function previewFile(file) {
  if(!file.type.startsWith('image/')) return alert('Only image files allowed');
  const reader = new FileReader();
   reader.readAsDataURL(file);
    reader.onloadend = () => {
    const thumb = document.createElement('div');
    thumb.classList.add('thumb');
    const img = document.createElement('img');
    img.src = reader.result;
    const progress = document.createElement('div');
    progress.classList.add('progress-container');
    thumb.appendChild(img);
    thumb.appendChild(progress);
    gallery.appendChild(thumb);
    simulateProgress(progress);
  };
}
function simulateProgress(progressBar) {
  let width = 0;
  const interval = setInterval(() => {
    width += 10;
    progressBar.style.width = width + '%';
    if (width >= 100) clearInterval(interval);
  }, 200); 
}







