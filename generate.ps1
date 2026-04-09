function escapeJs($text) {
    return $text.Replace('\', '\\').Replace('`', '\`').Replace('$', '\$')
}

$csvFiles = Get-ChildItem "D:\Code\*.csv"
$jsContent = "window.appDataRaw = {};`n"

foreach ($file in $csvFiles) {
    $baseName = $file.BaseName
    $content = [System.IO.File]::ReadAllText($file.FullName)
    $escaped = escapeJs $content
    $jsContent += "window.appDataRaw['$baseName'] = ``$escaped``;`n"
}

[System.IO.File]::WriteAllText("D:\Code\data.js", $jsContent)

