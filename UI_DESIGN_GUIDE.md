# 🎨 UI Design Guide - Visual Overview

## Login Screen

```
┌─────────────────────────────────────────┐
│                                         │
│    📞 Call Center                      │
│    Data Collection Portal              │
│                                         │
│  ┌─────────────────────────────────┐  │
│  │ Welcome Back                    │  │
│  │ Sign in to your account         │  │
│  │                                 │  │
│  │ Username: [_______________]     │  │
│  │ Password: [_______________]     │  │
│  │                                 │  │
│  │    [Sign In Button]             │  │
│  │                                 │  │
│  │ Demo Credentials:               │  │
│  │ • superadmin (Admin)            │  │
│  │ • tester_user1 (User)           │  │
│  └─────────────────────────────────┘  │
│                                         │
└─────────────────────────────────────────┘
```

---

## User Dashboard - Statistics Tab

```
┌──────────────────────────────────────────────┐
│ 📞 Call Center              [Logout Button]  │
├──────────────────────────────────────────────┤
│ Welcome, john_user! 👋                       │
│ Upload your audio recordings and transcripts │
│                                              │
│ [📊 Stats] [📝 Text] [🎵 Audio]              │
│                                              │
├──────────────────────────────────────────────┤
│ Your Upload Statistics                       │
│                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌──────┐│
│  │ 📦          │  │ ✅          │  │ ❌   ││
│  │             │  │             │  │      ││
│  │  Total      │  │  Passed OK  │  │Failed││
│  │   42        │  │    35       │  │  7   ││
│  └─────────────┘  └─────────────┘  └──────┘│
│                                              │
│ [🔄 Refresh Stats Button]                    │
└──────────────────────────────────────────────┘
```

---

## User Dashboard - Text Upload Tab

```
┌──────────────────────────────────────────────┐
│ 📞 Call Center              [Logout Button]  │
├──────────────────────────────────────────────┤
│ Welcome, john_user! 👋                       │
│                                              │
│ [📊 Stats] [📝 Text] [🎵 Audio]              │
│                                              │
├──────────────────────────────────────────────┤
│ 📝 Upload Text Transcript                    │
│                                              │
│ Bangla Conversation Transcript               │
│ ┌──────────────────────────────────────────┐ │
│ │ আপনার বাংলা পাঠ্য এখানে লিখুন...        │ │
│ │ আমি ভাত খাই। তুমি কেমন আছো?           │ │
│ │ আমি ভালো আছি।                          │ │
│ │                                          │ │
│ │                                          │ │
│ │                                          │ │
│ │ Character count: 45                      │ │
│ └──────────────────────────────────────────┘ │
│                                              │
│ [📤 Upload Text Button]                      │
│                                              │
│ ✅ Text uploaded successfully! Record #123   │
└──────────────────────────────────────────────┘
```

---

## User Dashboard - Audio Upload Tab

```
┌──────────────────────────────────────────────┐
│ 📞 Call Center              [Logout Button]  │
├──────────────────────────────────────────────┤
│ Welcome, john_user! 👋                       │
│                                              │
│ [📊 Stats] [📝 Text] [🎵 Audio]              │
│                                              │
├──────────────────────────────────────────────┤
│ 🎵 Upload Audio File                         │
│                                              │
│ ╔════════════════════════════════════════╗  │
│ ║           🎤                           ║  │
│ ║                                        ║  │
│ ║    Click to upload or drag & drop      ║  │
│ ║    meeting_recording.mp3               ║  │
│ ║                                        ║  │
│ ║    WAV, MP3 or OGG (max 50MB)          ║  │
│ ╚════════════════════════════════════════╝  │
│                                              │
│ Upload Progress: ▓▓▓▓▓▓░░░░░░░░░░░ 35%     │
│                                              │
│ [📤 Upload Audio Button]                     │
│                                              │
│ 💡 Tip: Large files may take longer...      │
└──────────────────────────────────────────────┘
```

---

## Admin Dashboard - Statistics

```
┌──────────────────────────────────────────────┐
│ 📞 Call Center              [Logout Button]  │
├──────────────────────────────────────────────┤
│ 👨‍💼 Admin Dashboard                           │
│ Review and manage all uploaded records       │
│                                              │
│  ┌─────────────┐  ┌──────────────┐  ┌─────┐│
│  │ 📦          │  │ ⏳           │  │ ❌  ││
│  │             │  │              │  │     ││
│  │ Total       │  │ Pending      │  │Failed││
│  │ Records     │  │ Review       │  │      ││
│  │   127       │  │    45        │  │  8   ││
│  └─────────────┘  └──────────────┘  └─────┘│
│                                              │
├──────────────────────────────────────────────┤
│ All Uploaded Records                         │
│                                              │
│ ┌────┬──────────┬─────────┬────────┬────────┐
│ │ ID │ Uploader │ Snippet │ Status │ Action │
│ ├────┼──────────┼─────────┼────────┼────────┤
│ │ 1  │ john     │ আমি ভাত│ PASS ✅│ [View] │
│ │ 2  │ mary     │ নমস্কার │ FAIL ❌│ [View] │
│ │ 3  │ john     │ তুমি কে │ PASS ✅│ [View] │
│ │ 4  │ bob      │ ভালো আ │ PASS ✅│ [View] │
│ │... │          │ ...    │ ...   │ ...    │
│ └────┴──────────┴─────────┴────────┴────────┘
│                                              │
└──────────────────────────────────────────────┘
```

---

## Admin - Review Modal

```
┌────────────────────────────────────────────┐
│ Review Record #23                          │
├────────────────────────────────────────────┤
│                                            │
│ Transcript: "আমি তোমার সাথে কথা বলতে      │
│ চাই। তুমি কেমন আছো? আমি ভালো আছি।"    │
│                                            │
│ Status:                                    │
│ ◉ ✅ Pass      ○ ❌ Fail                  │
│                                            │
│ Reason for Failure:                        │
│ [Reason is hidden when Pass selected]      │
│                                            │
│ [Cancel Button]  [Submit Review Button]    │
│                                            │
└────────────────────────────────────────────┘
```

---

## Color Palette

```
Primary Color (Indigo):
┌──────────┐
│  #0066CC │  Used for buttons, links, highlights
└──────────┘

Secondary Color (Teal):
┌──────────┐
│  #00CC99 │  Used for accents
└──────────┘

Success Color (Green):
┌──────────┐
│  #00CC00 │  ✅ Passed records, success messages
└──────────┘

Danger Color (Red):
┌──────────┐
│  #FF3333 │  ❌ Failed records, error messages
└──────────┘

Warning Color (Orange):
┌──────────┐
│  #FFAA00 │  ⏳ Pending items, warnings
└──────────┘

Neutral (Gray):
┌──────────┐
│  #F4F4F4 │  Background, borders, disabled
└──────────┘
```

---

## Responsive Breakpoints

### Mobile (< 640px)
```
┌──────────────┐
│ Header       │
├──────────────┤
│              │
│ Content      │
│ (stacked)    │
│              │
│              │
│ ┌──────────┐ │
│ │ Card 1   │ │
│ └──────────┘ │
│ ┌──────────┐ │
│ │ Card 2   │ │
│ └──────────┘ │
│ ┌──────────┐ │
│ │ Card 3   │ │
│ └──────────┘ │
│              │
└──────────────┘
```

### Tablet (768px - 1023px)
```
┌────────────────────────────────────┐
│ Header                    [Logout]  │
├────────────────────────────────────┤
│  ┌─────────────┐  ┌──────────────┐ │
│  │ Content     │  │ Stats Cards  │ │
│  │ (wide)      │  │ (2 columns)  │ │
│  │             │  │              │ │
│  └─────────────┘  └──────────────┘ │
└────────────────────────────────────┘
```

### Desktop (1024px+)
```
┌────────────────────────────────────────────────┐
│ Header                                [Logout]  │
├────────────────────────────────────────────────┤
│ ┌──────────────┐ ┌──────────────┐ ┌──────────┐ │
│ │ Stats Card 1 │ │ Stats Card 2 │ │ Stats 3  │ │
│ └──────────────┘ └──────────────┘ └──────────┘ │
│                                                 │
│ ┌────────────────────────────────────────────┐ │
│ │ Table with multiple columns                │ │
│ │ (All records visible in single view)       │ │
│ └────────────────────────────────────────────┘ │
│                                                 │
└────────────────────────────────────────────────┘
```

---

## Animations

### Fade In (0.5s)
```
Start:  Element at opacity 0%
       ▌ (invisible)

End:    Element at opacity 100%
       ████████ (visible)
```

### Slide Up (0.5s)
```
Start:  Element 20px below
       ▌
       
End:    Element at normal position
       ████████
```

### Transitions
- All buttons: smooth color transition (0.3s)
- All inputs: focus ring animation
- Upload progress: smooth width animation

---

## Icon Guide

| Icon | Usage |
|------|-------|
| 📞 | App logo |
| 👋 | Welcome greeting |
| 📊 | Statistics |
| 📝 | Text upload |
| 🎵 | Audio upload |
| 📤 | Upload button |
| 🎤 | Audio input |
| 👁️ | Preview |
| ✅ | Pass status |
| ❌ | Fail status |
| ⏳ | Pending |
| 🔄 | Refresh |
| 📦 | Records |
| 👨‍💼 | Admin |
| 🔍 | Review |
| ⚠️ | Warning |
| ℹ️ | Info |

---

## Interactions

### Hover States
```
Normal:  [Button Text] ← light blue
Hover:   [Button Text] ← darker blue, shadow
Active:  [Button Text] ← even darker, slight scale
Disabled: [Button Text] ← gray, opacity 50%
```

### Focus States
```
Input field:
│ [Input with text]
│  ↓ Focus (blue ring around border)
│ ╔════════════════╗
│ ║ [Input] ║
│ ╚════════════════╝
```

### Loading States
```
Button before: [📤 Upload Text]
Button during: [⏳ Uploading...]
Button after:  [📤 Upload Text] ← clickable again
```

---

## Error Handling

### Error Message Box
```
┌──────────────────────────────────────┐
│ ⚠️ Error Message                     │
│                                      │
│ This explains what went wrong        │
│ and how to fix it.                   │
└──────────────────────────────────────┘
(red background, red left border)
```

### Success Message Box
```
┌──────────────────────────────────────┐
│ ✅ Success!                          │
│                                      │
│ Your upload was successful!          │
│ Record ID: 12345                     │
└──────────────────────────────────────┘
(green background, green left border)
```

---

## Accessibility Features

✅ **Semantic HTML**: Proper headings, labels, buttons
✅ **Keyboard Navigation**: Tab through all interactive elements
✅ **ARIA Labels**: Screen reader support
✅ **Color Contrast**: WCAG AA compliant
✅ **Focus Indicators**: Clear focus rings on interactive elements

---

## Design Philosophy

1. **Clarity**: Clear hierarchy, easy to understand
2. **Consistency**: Same styles throughout app
3. **Feedback**: User always knows what's happening
4. **Efficiency**: Minimal clicks to accomplish tasks
5. **Beauty**: Polished, modern appearance
6. **Accessibility**: Works for everyone

---

**This design provides a professional, user-friendly experience! 🎉**
