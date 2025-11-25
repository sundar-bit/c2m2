$pptxPath = "C:\workspace\c2m2\C2M2 V2.1 Self-Evaluation Workshop Kickoff Presentation -- July 2023.pptx"
$outputDir = "C:\workspace\c2m2"

$ppt = New-Object -ComObject PowerPoint.Application
$presentation = $ppt.Presentations.Open($pptxPath)

for($i=1; $i -le [Math]::Min(5, $presentation.Slides.Count); $i++) {
    $outputPath = Join-Path $outputDir "slide$i.png"
    $presentation.Slides[$i].Export($outputPath, 'PNG')
    Write-Host "Exported slide $i to $outputPath"
}

$presentation.Close()
$ppt.Quit()
[System.Runtime.Interopservices.Marshal]::ReleaseComObject($ppt) | Out-Null
