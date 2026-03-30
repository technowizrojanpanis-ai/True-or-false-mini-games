# Sound Effects for Quiz Master

This folder contains sound effects for the quiz game.

## Required Files

Add the following MP3 files to this directory:

1. **correct.mp3** - Sound effect that plays when an answer is correct
2. **incorrect.mp3** - Sound effect that plays when an answer is incorrect

## Where to Find Sounds

### Free Sound Resources
- **Freesound.org** - https://freesound.org (search for "correct" or "wrong" sounds)
- **Zapsplat** - https://www.zapsplat.com (free sound library)
- **Pixabay** - https://pixabay.com/sound-effects/ (free sounds)
- **OpenGameArt** - https://opengameart.org (game sound effects)

### Recommended Sounds

**Correct Answer Sound:**
- Look for: "correct", "ding", "positive feedback", "success", "chime" sounds
- Recommended style: Uplifting, cheerful beep or chime (200-800ms duration)
- Example: A bright "ding!" or ascending tone

**Incorrect Answer Sound:**
- Look for: "wrong", "error", "buzz", "fail", "negative feedback" sounds
- Recommended style: Lower-pitched buzzer or sad tone (300-600ms duration)
- Example: A double "buzz-buzz" or descending tone

## Installation Steps

1. Download the desired sound files in MP3 format
2. Place them in this folder (public/sounds/)
3. Name them exactly: `correct.mp3` and `incorrect.mp3`
4. Refresh your browser - sounds will now play when answering questions

## Alternative: Custom Audio Generation

If you don't have MP3 files, the game has a **fallback system** that generates simple beep sounds using Web Audio API:
- **Correct**: Higher pitch (800 Hz) beep for 0.3 seconds
- **Incorrect**: Lower pitch (300 Hz) beep for 0.5 seconds

The game will automatically use these fallback sounds if the MP3 files are not found.

## Customize Sound Volumes

Edit [Quiz.jsx](../../src/components/Quiz.jsx) and change this line:
```javascript
audio.volume = 0.5; // Change 0.5 to a value between 0 and 1
```

- `0.1` = Very quiet
- `0.5` = Medium (default)
- `1.0` = Very loud

## Troubleshooting

### Sounds don't play
1. Check browser console (F12) for errors
2. Ensure MP3 files are properly named: `correct.mp3` and `incorrect.mp3`
3. Check file permissions - files should be readable
4. Refresh the browser with hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Sounds play sometimes but not always
- Browser may have autoplay restrictions
- Try interacting with the page first (click something)
- Check if your browser allows audio autoplay
- Try a different browser

### Web Audio API Fallback Not Working
- Some older browsers don't support Web Audio API
- Check browser console for specific errors
- Consider upgrading your browser

## License and Attribution

When downloading sounds from external sites, please:
1. Respect the license requirements (usually Creative Commons)
2. Add proper attribution if required
3. Ensure sounds are suitable for educational use

Enjoy adding custom sounds to your quiz game! 🎵
