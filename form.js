// =============================================
// Add / Edit Project Form Logic
// =============================================

let editingId = null;

document.addEventListener('DOMContentLoaded', async () => {
  // Check if editing
  const params = new URLSearchParams(window.location.search);
  editingId = params.get('id');

  const formTitle = document.getElementById('formTitle');
  const formSubtitle = document.getElementById('formSubtitle');
  const submitBtn = document.getElementById('submitBtn');

  if (editingId) {
    if (formTitle) formTitle.textContent = 'Edit Project';
    if (formSubtitle) formSubtitle.textContent = 'Update the details of your existing project.';
    if (submitBtn) submitBtn.textContent = '💾 Save Changes';
    await loadProjectData(editingId);
  }

  const form = document.getElementById('projectForm');
  if (form) {
    form.addEventListener('submit', handleSubmit);
  }
});

async function loadProjectData(id) {
  try {
    const res = await fetch(`/api/projects/${id}`);
    const data = await res.json();
    if (!data.success) throw new Error(data.error);

    const p = data.data;
    setValue('title', p.title);
    setValue('description', p.description);
    setValue('tools', p.tools);
    setValue('studentName', p.studentName);
    setValue('githubLink', p.githubLink);
    setValue('status', p.status);
  } catch (err) {
    showToast('Could not load project: ' + err.message, 'error');
  }
}

function setValue(id, value) {
  const el = document.getElementById(id);
  if (el) el.value = value || '';
}

async function handleSubmit(e) {
  e.preventDefault();
  clearErrors();

  const formData = {
    title:       getVal('title'),
    description: getVal('description'),
    tools:       getVal('tools'),
    studentName: getVal('studentName'),
    githubLink:  getVal('githubLink'),
    status:      getVal('status')
  };

  // Validate
  let hasError = false;
  if (!formData.title) {
    showError('titleError', 'Project title is required.'); hasError = true;
  }
  if (!formData.description) {
    showError('descError', 'Description is required.'); hasError = true;
  }
  if (!formData.tools) {
    showError('toolsError', 'Tools/Technologies are required.'); hasError = true;
  }
  if (!formData.studentName) {
    showError('nameError', 'Student name is required.'); hasError = true;
  }
  if (hasError) return;

  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Saving...'; }

  try {
    const url    = editingId ? `/api/projects/${editingId}` : '/api/projects';
    const method = editingId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const data = await res.json();
    if (!data.success) throw new Error(data.error);

    showToast(editingId ? 'Project updated!' : 'Project added!', 'success');
    setTimeout(() => { window.location.href = '/projects'; }, 1200);
  } catch (err) {
    showToast('Error: ' + err.message, 'error');
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = editingId ? '💾 Save Changes' : '➕ Add Project';
    }
  }
}

function getVal(id) {
  return (document.getElementById(id)?.value || '').trim();
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.classList.add('visible'); }
}

function clearErrors() {
  document.querySelectorAll('.form-error').forEach(el => {
    el.textContent = '';
    el.classList.remove('visible');
  });
}
