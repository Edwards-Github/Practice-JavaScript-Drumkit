document.addEventListener('keydown', function (event) {
  let action = event.key;
  let audioName = "";

  switch (action) {
    case 'a':
      audioName = "clap.wav";
      break;
    case 's':
      audioName = "hihat.wav";
      break;
    case 'd':
      audioName = "kick.wav";
      break;
    case 'f':
      audioName = "openhat.wav";
      break;
    case 'g':
      audioName = "boom.wav";
      break;
    case 'h':
      audioName = "ride.wav";
      break;
    case 'j':
      audioName = "snare.wav";
      break;
    case 'k':
      audioName = "tom.wav";
      break;
    case 'l':
      audioName = "tink.wav";
      break;
    default:
      console.log('unknown key');
  }

  let audioPath = `sounds/${audioName}`
  let audio = new Audio(audioPath);

  audio.play( ).catch(error => {
    console.error("Playback blocked. No such audio file exists", error);
  });
})