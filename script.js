<script src="script.js"></script>

function toggleVoice(el){
    const txt = document.getElementById('voice-text');
    const mic = el.querySelector('.mic-btn');
    if(mic.style.background==='rgb(19, 136, 8)'){
      mic.style.background='var(--saffron)';
      txt.textContent='Tap to speak your profile';
      txt.style.color='';
    } else {
      mic.style.background='var(--india-green)';
      txt.textContent='Listening... Speak your profile';
      txt.style.color='var(--india-green)';
      setTimeout(()=>{
        mic.style.background='var(--saffron)';
        txt.textContent='"I am a 42-year-old female farmer in Gujarat, SC category, income ₹1.2L, 1.5 acres land"';
        txt.style.color='var(--saffron)';
        document.getElementById('age').value=42;
        document.getElementById('gender').value='Female';
        document.getElementById('state').value='Gujarat';
        document.getElementById('cat').value='SC';
        document.getElementById('occ').value='Farmer';
        document.getElementById('income').value='₹1,20,000';
      },2000);
    }
  }
  
  /* Copy the rest of your JS functions: handleDocUpload(), analyzeProfile(), showPreviewResults(), etc. */