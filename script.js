/* --- Slideshow (Runs only on pages with slides) --- */
let slideIndex = 1;
if (document.getElementsByClassName("mySlides").length > 0) {
  showSlides(slideIndex);
}

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("demo");
  let captionText = document.getElementById("caption");
  if (slides.length === 0) return;

  if (n > slides.length) { slideIndex = 1; }
  if (n < 1) { slideIndex = slides.length; }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
  if (captionText) {
    captionText.innerHTML = dots[slideIndex - 1].alt;
  }
}

/* --- Household Form Logic (Runs only on form.html) --- */
document.addEventListener('DOMContentLoaded', () => {
  const addMemberBtn = document.getElementById('addMemberBtn');
  const membersContainer = document.getElementById('membersContainer');
  const householdForm = document.getElementById('householdForm');

  // Add new household member row
  if (addMemberBtn && membersContainer) {
    addMemberBtn.addEventListener('click', () => {
      const row = document.createElement('div');
      row.className = 'member-row';
      row.innerHTML = `
        <input type="text" name="household_members[]" placeholder="Member full name (and age/relationship)" />
        <button type="button" class="btn-remove" title="Remove">✕</button>
      `;

      // Attach remove click directly to the new X button
      row.querySelector('.btn-remove').addEventListener('click', () => {
        row.remove();
      });

      membersContainer.appendChild(row);
    });
  }

  // Handle form submission
  if (householdForm) {
    const statusMsg = document.getElementById('statusMsg');
    const submitBtn = document.getElementById('submitBtn');

    householdForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      const formData = new FormData(householdForm);

      try {
        const response = await fetch(householdForm.action, {
          method: 'POST',
          body: formData
        });
        const result = await response.json();

        if (response.ok && result.success !== false) {
          statusMsg.className = 'status-msg status-success';
          statusMsg.textContent = 'Thank you! Your household information has been submitted.';
          householdForm.reset();
          membersContainer.innerHTML = `
            <div class="member-row">
              <input type="text" name="household_members[]" placeholder="Member full name (and age/relationship)" />
            </div>
          `;
        } else {
          throw new Error(result.message || 'Submission failed');
        }
      } catch (err) {
        statusMsg.className = 'status-msg status-error';
        statusMsg.textContent = 'Something went wrong. Please try again.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Form';
      }
    });
  }
});
