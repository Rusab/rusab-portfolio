# How to Add Images to Your Portfolio

## 📸 Competition Photos

Drop photos into `public/competitions/<slug>/`. They appear on the Competitions page automatically, sorted by filename (`01.jpg`, `02.jpg`, ...). The first one is the cover on the home page.

**New competition:** add an entry to `data/competitions.ts` (newest first), then create a folder in `public/competitions/` with the same `slug`. Set `featured: true` to show it on the home page.

## 🌀 Beyblade Photos

Drop photos into `public/beyblade/`. The rest of the page is in `app/beyblade/page.tsx`.

After adding photos, rebuild or redeploy the site.

---

## 📄 CV File

Replace `public/cv.pdf`, keeping that filename. The download button on the home page uses it.

---

## 🖼️ Profile Image (Already Added)

Your profile image is at: `public/Rusab_Image.png`

To update it:
1. Replace the file at that location
2. Keep the same filename OR
3. Update the path in `components/Hero.tsx` (line 98)

---

## 🤖 Robotics Project Images (Optional)

Currently robotics cards use placeholder backgrounds. To add real images:

1. Create folder: `public/robotics/`
2. Add your robot images
3. Update `components/Robotics.tsx`:

```typescript
{
  title: "Your Robot",
  description: "Description...",
  icon: Bot,
  tech: ["ROS", "Python"],
  image: "/robotics/robot1.jpg"  // ← Add this line
}
```

---

## 📊 Publication Images (Optional)

Publications don't need images, but if you want to add paper thumbnails:

1. Create folder: `public/publications/`
2. Add thumbnail images
3. Update `data/publications.ts`:

```typescript
{
  id: "1",
  title: "Your Paper",
  // ... other fields ...
  image: "/publications/paper1-thumbnail.jpg"  // ← Add this
}
```

---

## 🎨 Image Optimization Tips

### For Best Performance:

1. **Compress Images:**
   - Use [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/)
   - Aim for < 200KB per image

2. **Resize Before Upload:**
   - Achievements: 800x600px
   - Profile: 600x750px (portrait)
   - Robotics: 800x600px
   - Thumbnails: 400x300px

3. **Use WebP Format (Optional):**
   - Better compression than JPG
   - Just change extension: `.webp`
   - Next.js handles it automatically

