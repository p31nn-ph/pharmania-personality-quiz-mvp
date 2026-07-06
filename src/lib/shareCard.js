function roundedRectPath(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function drawWrappedText(context, text, x, startY, maxWidth, lineHeight) {
  const words = text.split(" ");
  const lines = [];
  let currentLine = "";

  words.forEach((word) => {
    const trialLine = currentLine ? `${currentLine} ${word}` : word;
    if (context.measureText(trialLine).width <= maxWidth) {
      currentLine = trialLine;
      return;
    }

    if (currentLine) {
      lines.push(currentLine);
    }

    currentLine = word;
  });

  if (currentLine) {
    lines.push(currentLine);
  }

  lines.forEach((line, index) => {
    context.fillText(line, x, startY + index * lineHeight);
  });

  return lines.length;
}

function drawPill(context, label, x, y, fill, ink) {
  context.font = "600 34px Sarabun, sans-serif";
  const width = context.measureText(label).width + 60;
  const height = 68;

  roundedRectPath(context, x, y, width, height, 34);
  context.fillStyle = fill;
  context.fill();

  context.fillStyle = ink;
  context.fillText(label, x + 30, y + 43);

  return width;
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
        return;
      }

      reject(new Error("Unable to generate share image."));
    }, "image/png");
  });
}

export async function renderStoryCard({
  personality,
  displayName,
  compatibleName,
  shareUrl,
}) {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Canvas is not available in this browser.");
  }

  const { accent, accentSoft, glow, ink } = personality.palette;

  const backgroundGradient = context.createLinearGradient(0, 0, 1080, 1920);
  backgroundGradient.addColorStop(0, "#FAF6EE");
  backgroundGradient.addColorStop(0.5, glow);
  backgroundGradient.addColorStop(1, "#F7EFE2");
  context.fillStyle = backgroundGradient;
  context.fillRect(0, 0, 1080, 1920);

  context.globalAlpha = 0.18;
  context.fillStyle = accent;
  context.beginPath();
  context.arc(900, 240, 220, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.arc(140, 1550, 290, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 1;

  roundedRectPath(context, 84, 88, 912, 1744, 44);
  context.fillStyle = "rgba(255, 255, 255, 0.72)";
  context.fill();
  context.strokeStyle = "rgba(59, 36, 21, 0.08)";
  context.lineWidth = 3;
  context.stroke();

  roundedRectPath(context, 140, 146, 316, 62, 31);
  context.fillStyle = accentSoft;
  context.fill();
  context.fillStyle = ink;
  context.font = "700 28px Sarabun, sans-serif";
  context.fillText("PHARMANIA PERSONALITY QUIZ", 170, 187);

  context.fillStyle = "rgba(59, 36, 21, 0.58)";
  context.font = "400 34px Sarabun, sans-serif";
  context.fillText(
    displayName ? `${displayName.trim()} got` : "Your result is",
    140,
    286,
  );

  context.fillStyle = ink;
  context.font = "700 92px Pridi, serif";
  context.fillText(personality.name, 140, 390);

  context.fillStyle = accent;
  context.font = "700 52px Sarabun, sans-serif";
  context.fillText(personality.thaiName, 140, 458);

  roundedRectPath(context, 140, 520, 800, 236, 32);
  context.fillStyle = "rgba(255, 255, 255, 0.92)";
  context.fill();
  context.fillStyle = ink;
  context.font = "400 42px Sarabun, sans-serif";
  drawWrappedText(context, personality.shareLine, 184, 606, 708, 62);

  context.fillStyle = "rgba(59, 36, 21, 0.62)";
  context.font = "500 30px Sarabun, sans-serif";
  context.fillText(`Inspired by ${personality.inspiredBy}`, 184, 714);

  let keywordX = 140;
  const keywordY = 820;
  personality.keywords.forEach((keyword, index) => {
    const width = drawPill(
      context,
      keyword,
      keywordX,
      keywordY,
      index === 1 ? accentSoft : "rgba(255, 255, 255, 0.95)",
      ink,
    );
    keywordX += width + 18;
  });

  roundedRectPath(context, 140, 958, 800, 310, 32);
  context.fillStyle = "rgba(255, 255, 255, 0.95)";
  context.fill();
  context.fillStyle = ink;
  context.font = "700 30px Sarabun, sans-serif";
  context.fillText("What makes this result feel like you", 184, 1020);
  context.font = "500 36px Sarabun, sans-serif";
  personality.strengths.forEach((strength, index) => {
    context.fillText(`• ${strength}`, 184, 1102 + index * 66);
  });

  roundedRectPath(context, 140, 1318, 800, 190, 32);
  context.fillStyle = accentSoft;
  context.fill();
  context.fillStyle = ink;
  context.font = "700 28px Sarabun, sans-serif";
  context.fillText("Good match", 184, 1378);
  context.font = "700 46px Pridi, serif";
  context.fillText(compatibleName, 184, 1452);

  context.fillStyle = "rgba(59, 36, 21, 0.68)";
  context.font = "500 28px Sarabun, sans-serif";
  context.fillText("Share to your story or tag a friend to compare results", 140, 1636);

  context.fillStyle = ink;
  context.font = "600 30px Sarabun, sans-serif";
  context.fillText(shareUrl, 140, 1734);

  return canvasToBlob(canvas);
}
