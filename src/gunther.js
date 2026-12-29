// Gunther, a bearded dragon (Pogona vitticeps) after the real animal, drawn like the other figures: few bold shapes, thick outline, bulging eyes.
// What makes him one: flat wedge-shaped head, long low trunk, belly close to the ground, sprawling legs, a tail about as long as the rest, thorns at beard, flank and back.
// Side view, facing left, feet at (0,0).
const GUNTHER_BOX = [-70, -66, 166, 70];
const SAND = "#c9a05c", GUNTHER_ART = picture(GUNTHER_BOX, tube("M-16-18Q-30-16-28-5", "#94683d", 7) + tube("M30-14Q20-14 18-5", "#94683d", 7) + line("M-28-3H-37M18-3H9", INK, 8.4) + line("M-28-3H-37M18-3H9", "#94683d", 4)
    + shape("M-14-36L-7-47-1-34ZM2-34L10-44 15-30ZM18-29L26-38 31-24ZM34-23L42-30 46-17Z", "#8a6f42", { sh: 0 })
    + shape("M-28-38Q-4-39 18-31 40-21 56-13 72-7 80-12 87-18 87-30 97-10 82-2 66 4 46 0 26-3 4-4-16-6-28-22Z", SAND) + shape("M-24-16Q0-9 24-7 46-4 64-3 46 2 28-3 6-3-12-6Z", "#ecd09a", { sh: 0, w: .01 }) + line("M-4-28l7 2M12-23l7 2.500M29-17l6 2.500".replaceAll(".500", ".5"), "#94713d", 4) + line("M50-14l-1 9M62-9l0 8M74-9l3 7", "#94713d", 4)
    + shape("M2-14 6-5 11-12ZM16-11 20-3 25-9Z", "#fbeec4", { sh: 0, w: .8 }) + tube("M44-12Q28-16 34-5", SAND, 7) + tube("M-10-22Q4-14-10-5", SAND, 7) + line("M34-3H24M-10-3H-20", INK, 8.4) + line("M34-3H24M-10-3H-20", SAND, 4)
    + shape("M-19-44L-7-45-15-37-5-34-15-29-7-22-20-24Z", "#fbeec4", { sh: 0, w: .8 }) + shape("M-59-31L-54-19-48-26-43-14-37-23-31-12-26-22-18-14-15-32Z", "#8a5a34", { k: .4 })
    + shape("M-67-35Q-66-43-54-45-42-52-29-49-14-45-14-34-17-24-32-24-54-26-67-35Z", "#e8a83e") + line("M-66-35Q-46-30-26-32-20-33-18-38", INK, 2.6) + line("M-60-40h.1", INK, 3.2) + line("M-24-40h.1M-21-34h.1M-28-28h.1", "#b97a22", 3.4)
    + eye(-31, -50, -2.6, .6, 8.2) + eye(-45, -49, -2.6, .6, 8.2) + lid(-31, -50, "#c4862c", -1, 8.2) + lid(-45, -49, "#c4862c", -1, 8.2));
