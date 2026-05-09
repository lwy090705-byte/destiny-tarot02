<?php
// 56장의 타로 카드 이미지 생성
for ($i = 1; $i <= 56; $i++) {
    $cardNum = str_pad($i, 2, '0', STR_PAD_LEFT);
    $filename = "card_{$cardNum}.svg";
    
    // 카드별 고유 색상 (무지개 그라데이션)
    $hue = ($i / 56) * 360;
    $baseColor = "hsl({$hue}, 70%, 60%)";
    $lightColor = "hsl({$hue}, 70%, 80%)";
    
    $svg = <<<SVG
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150" width="100" height="150">
  <defs>
    <linearGradient id="cardGrad{$i}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:{$lightColor};stop-opacity:1" />
      <stop offset="100%" style="stop-color:{$baseColor};stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Card background -->
  <rect width="100" height="150" rx="8" fill="url(#cardGrad{$i})"/>
  
  <!-- Card number top-left -->
  <text x="8" y="16" font-size="12" font-weight="bold" fill="white" opacity="0.8">{$cardNum}</text>
  
  <!-- Card number bottom-right (rotated) -->
  <g transform="translate(92, 140) rotate(180)">
    <text x="0" y="0" font-size="12" font-weight="bold" fill="white" opacity="0.8">{$cardNum}</text>
  </g>
  
  <!-- Center decoration -->
  <circle cx="50" cy="75" r="20" fill="none" stroke="white" stroke-width="1.5" opacity="0.6"/>
  <circle cx="50" cy="75" r="10" fill="white" opacity="0.3"/>
  
  <!-- Large number in center -->
  <text x="50" y="82" font-size="32" font-weight="bold" fill="white" text-anchor="middle" opacity="0.7">{$i}</text>
  
  <!-- Border -->
  <rect x="2" y="2" width="96" height="146" rx="6" fill="none" stroke="white" stroke-width="1" opacity="0.4"/>
</svg>
SVG;
    
    file_put_contents("/public/tarot/{$filename}", $svg);
    echo "Created card_{$cardNum}.svg\n";
}
?>
