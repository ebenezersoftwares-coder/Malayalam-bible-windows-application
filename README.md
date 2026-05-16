# Malayalam-bible-windows-application
Based on the 1910 Malayalam Bible edition.  No ads and completely free.  Large, clean fonts for readability.  Inspired by Windows 11 UI design.  Quick navigation to any book, chapter, or verse.  Works offline without internet.
<img width="3839" height="2068" alt="Screenshot 2026-05-16 104628" src="https://github.com/user-attachments/assets/8106178e-0504-4b65-a910-32f65906d7e9" />
# Malayalam Bible Windows Application

## 🛠️ Build Instructions (Windows x64, x86, ARM)

This project is a C# Windows application built with **Visual Studio**.  
Follow the steps below to compile for multiple target architectures.

---

### 📋 Prerequisites
- **Visual Studio 2022 or later** (Community/Professional/Enterprise)
- Workloads:
  - `.NET desktop development`
  - `Universal Windows Platform development` (if targeting UWP)
- Latest Windows SDK installed

---

### ⚙️ Steps to Compile

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/MalayalamBible.git
cd MalayalamBible
   You can download Malayalam Bible apps for Windows directly from the Microsoft Store. The most popular options are free, offline-capable, and include both the Old and New Testaments in Malayalam.

📖 Top Malayalam Bible Windows Applications
1. Malayalam Bible സത്യവേദപുസ്തകം (JD Books)
Features:

Complete Old & New Testaments in Malayalam.

Side-by-side comparison with King James Version (KJV).

Daily reading plan with reminders.

Audio narration for hands-free listening.

Powerful search with multiple match modes.

Bookmarks, notes, and study tools with cross-references.

Six handcrafted color themes and adjustable text size.

Works fully offline.

Best for: Serious study, bilingual comparison, and daily devotion.
Microsoft Apps

2. Malayalam Bible Free (Ebenezer Softwares)
Features:

Based on the 1910 Malayalam Bible edition.

No ads and completely free.

Large, clean fonts for readability.

Inspired by Windows 11 UI design.

Quick navigation to any book, chapter, or verse.

Works offline without internet.

Open-source with Creative Commons license.

Best for: Readers who want a clean, distraction-free, ad-free Malayalam Bible.
Microsoft Apps

3. Holy Bible Malayalam
Features:

Simple and friendly interface.

Contains both Old & New Testaments.

Works fully offline.

Free and lightweight.

Best for: Users who want a straightforward, minimal Bible app for regular reading.
- **Visual Studio 2022 or later** (Community/Professional/Enterprise)
- Workloads:
  - `.NET desktop development`
  - `Universal Windows Platform development` (if targeting UWP)
- Windows SDK (latest version recommended)

---

### ⚙️ Steps to Compile

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/MalayalamBible.git
   cd MalayalamBible
Open the solution

Launch Visual Studio.

Open MalayalamBible.sln.

Select target architecture

In the Solution Configurations dropdown, choose:

Debug or Release

In the Solution Platforms dropdown, select:

x64 → 64-bit build

x86 → 32-bit build

ARM64 → ARM build

If ARM64 is not listed, go to Configuration Manager → Active Solution Platform → New… → select ARM64.

Build the project

Press Ctrl+Shift+B or go to Build → Build Solution.

Output binaries will be generated in:

Code


Copy
/bin/x64/Debug/
/bin/x86/Release/
/bin/ARM64/Debug/
📦 Packaging (Optional)
To create an installable package:

Right-click the project → Publish.

Choose Folder or MSIX Packaging.

Configure target runtime (win-x64, win-x86, win-arm64).

✅ Notes
Ensure AppxManifest.xml is updated with correct package identity if publishing as UWP/MSIX.

Use Program.cs as the entry point for desktop builds.

Assets (icons, images) are located in /Assets.

🚀 Multi-Platform Build Script (Optional)
You can automate builds with PowerShell:

powershell


Copy
dotnet build MalayalamBible.sln -c Release -r win-x64
dotnet build MalayalamBible.sln -c Release -r win-x86
dotnet build MalayalamBible.sln -c Release -r win-arm64
📖 Contributing
Pull requests are welcome! Please ensure your changes build successfully on all three target platforms before submitting.

Code


Copy

---

This note will make your repo **developer-friendly** and ensure contributors can easily compile for **Windows 64-bit, 32-bit, and ARM**.  

Would you like me to also draft a **PowerShell/CI pipeline (GitHub Actions)** so builds for all three architectures run automatically on every commit?






Edit in a page
You said

create a ready to copy file
Copilot said
Here’s a ready-to-copy GitHub README file you can drop straight into your repository. It’s formatted for clarity and includes instructions for compiling your Malayalam Bible Windows app on x64, x86, and ARM using Visual Studio.

Save this as README.md in your project root:

markdown


Copy
# Malayalam Bible Windows Application

## 🛠️ Build Instructions (Windows x64, x86, ARM)

This project is a C# Windows application built with **Visual Studio**.  
Follow the steps below to compile for multiple target architectures.

---

### 📋 Prerequisites
- **Visual Studio 2022 or later** (Community/Professional/Enterprise)
- Workloads:
  - `.NET desktop development`
  - `Universal Windows Platform development` (if targeting UWP)
- Latest Windows SDK installed

---

### ⚙️ Steps to Compile

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/MalayalamBible.git
   cd MalayalamBible
   
Open the solution

Launch Visual Studio.

Open MalayalamBible.sln.

Select target architecture

In the Solution Configurations dropdown, choose:

Debug or Release

In the Solution Platforms dropdown, select:

x64 → 64-bit build

x86 → 32-bit build

ARM64 → ARM build

If ARM64 is not listed, go to Configuration Manager → Active Solution Platform → New… → select ARM64.

Build the project

Press Ctrl+Shift+B or go to Build → Build Solution.

Output binaries will be generated in:

Code

Copy
/bin/x64/Debug/
/bin/x86/Release/
/bin/ARM64/Debug/
📦 Packaging (Optional)
To create an installable package:

Right-click the project → Publish.

Choose Folder or MSIX Packaging.

Configure target runtime (win-x64, win-x86, win-arm64).

🚀 Multi-Platform Build Script (Optional)
Automate builds with PowerShell:

powershell


Copy
dotnet build MalayalamBible.sln -c Release -r win-x64
dotnet build MalayalamBible.sln -c Release -r win-x86
dotnet build MalayalamBible.sln -c Release -r win-arm64
📖 Contributing
Pull requests are welcome! Please ensure your changes build successfully on all three target platforms before submitting.



