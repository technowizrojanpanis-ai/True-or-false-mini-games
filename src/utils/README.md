# Sound Files

This folder should contain the following MP3 files for quiz sound effects:

- **correct.mp3** - Sound for correct answers
- **incorrect.mp3** - Sound for incorrect answers

## How to Add Your Sound Files

1. Obtain or create your MP3 files:
   - For free sounds, visit: Freesound.org, Zapsplat.com, or Pixabay.com
   - Or create your own using audio software

2. Place the files in this folder (`src/utils/`)

3. The app will automatically use these files when you answer quiz questions

## Fallback Behavior

If the MP3 files are not found, the app will automatically generate synthesized beep sounds:
- **Correct**: Ascending tone (600-900 Hz)
- **Incorrect**: Descending double-buzz (400-150 Hz)

## Sound File Recommendations

### Correct Answer Sound
- uplifting, positive tone
- short duration (0.3-0.5 seconds)
- avoid overly loud or jarring sounds
- Examples: bell chime, ding, positive beep, ascending tone

### Incorrect Answer Sound  
- distinctive buzz or error tone
- short duration (0.4-0.6 seconds)
- clearly different from correct sound
- Examples: buzzer, error beep, descending tone, negative tone

## Recommended Free Resources

1. **Freesound.org** - Community-driven sound library
2. **Zapsplat.com** - High-quality free sound effects
3. **Pixabay.com** - Royalty-free audio
4. **OpenGameArt.org** - Free game audio assets
