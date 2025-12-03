# Copies assets from WP-website folder into the React project's public folder
# This script copies ONLY IMAGES from WP-website to ensure the React app is independent
# 
# Run this from the project root via: npm run copy-assets

Set-StrictMode -Version Latest

$scriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Definition
$projectRoot = Split-Path -Parent $scriptRoot
$wpSiteRoot = Join-Path (Split-Path -Parent $projectRoot) "WP-website"
$destPublic = Join-Path $projectRoot "public"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Copying WP-website IMAGES to React app" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Source WP site: $wpSiteRoot"
Write-Host "Destination public folder: $destPublic"
Write-Host ""

# Check if source exists
if(-not (Test-Path $wpSiteRoot)){
    Write-Host "ERROR: WP-website folder not found at $wpSiteRoot" -ForegroundColor Red
    exit 1
}

# Clean destination if it exists
if(Test-Path $destPublic){
    Write-Host "Cleaning existing public folder..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force $destPublic | Out-Null
}

# Create fresh public folder
New-Item -ItemType Directory -Path $destPublic -Force | Out-Null

# Copy only images from wp-content/uploads
$srcUploads = Join-Path $wpSiteRoot "wp-content\uploads"
if(Test-Path $srcUploads){
    $destUploads = Join-Path $destPublic "wp-content\uploads"
    New-Item -ItemType Directory -Path $destUploads -Force | Out-Null
    
    Write-Host "Copying images from wp-content/uploads..." -ForegroundColor Yellow
    
    # Copy only image files (jpg, png, jpeg, gif, svg)
    Get-ChildItem -Path $srcUploads -Recurse -Include *.jpg,*.png,*.jpeg,*.gif,*.svg | ForEach-Object {
        $relativePath = $_.FullName.Substring($srcUploads.Length + 1)
        $destPath = Join-Path $destUploads $relativePath
        $destDir = Split-Path -Parent $destPath
        
        if(-not (Test-Path $destDir)){
            New-Item -ItemType Directory -Path $destDir -Force | Out-Null
        }
        
        Copy-Item -Path $_.FullName -Destination $destPath -Force
    }
    
    $imageCount = (Get-ChildItem -Path $destUploads -Recurse -Include *.jpg,*.png,*.jpeg,*.gif,*.svg | Measure-Object).Count
    Write-Host "OK: Copied $imageCount image files" -ForegroundColor Green
} else {
    Write-Host "ERROR: wp-content/uploads not found at $srcUploads" -ForegroundColor Red
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Image copy complete!" -ForegroundColor Cyan
Write-Host "All images are now in: public/wp-content/uploads/" -ForegroundColor Cyan
Write-Host "React app has NO dependencies on WP site" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next: npm run dev" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
