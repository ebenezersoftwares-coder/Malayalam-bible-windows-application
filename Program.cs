using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.IO;
using System.Windows.Forms;
using Microsoft.Web.WebView2.WinForms;
using Microsoft.Web.WebView2.Core;

class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();

        var form = new Form
        {
            Text = "Holy Bible Malayalam",
            WindowState = FormWindowState.Maximized,
            BackColor = Color.White,

            // ✅ Minimum desktop resolution
            MinimumSize = new Size(1280, 720)
        };

        // App Icon
        form.Icon = new Icon(
            Path.Combine(AppContext.BaseDirectory, "Assets", "MalayalamBible.ico")
        );

        // =============================
        // WEBVIEW
        // =============================
        var webView = new WebView2 { Dock = DockStyle.Fill };
        form.Controls.Add(webView);

        // =============================
        // CLEAN WHITE LOADER (UNCHANGED)
        // =============================
        var loader = new DoubleBufferedPanel
        {
            Dock = DockStyle.Fill,
            BackColor = Color.White
        };

        // Main content container
        var contentPanel = new Panel
        {
            AutoSize = true,
            BackColor = Color.Transparent,
            Anchor = AnchorStyles.None
        };

        // Progress Ring Loader
        var ringPanel = new DoubleBufferedPanel
        {
            Width = 100,
            Height = 100,
            BackColor = Color.Transparent
        };

        float ringAngle = 0f;
        var ringTimer = new Timer { Interval = 20 };
        ringTimer.Tick += (s, e) =>
        {
            ringAngle += 5f;
            if (ringAngle >= 360f) ringAngle = 0f;

            var bmp = new Bitmap(100, 100);
            using (var g = Graphics.FromImage(bmp))
            {
                g.SmoothingMode = SmoothingMode.AntiAlias;
                g.Clear(Color.Transparent);

                using var pen = new Pen(Color.FromArgb(120, 60, 60, 60), 6)
                {
                    StartCap = LineCap.Round,
                    EndCap = LineCap.Round
                };

                g.TranslateTransform(50, 50);
                g.RotateTransform(ringAngle);
                g.DrawArc(pen, -30, -30, 60, 60, 0, 270);
            }

            ringPanel.BackgroundImage?.Dispose();
            ringPanel.BackgroundImage = bmp;
        };
        ringTimer.Start();

        // Title label inside loader
        var titleLabel = new Label
        {
            Text = "Holy Bible Malayalam",
            Font = new Font("Segoe UI", 14, FontStyle.Bold),
            ForeColor = Color.FromArgb(80, 80, 80),
            AutoSize = true,
            TextAlign = ContentAlignment.MiddleCenter,
            Margin = new Padding(0, 20, 0, 0)
        };

        // Assemble content
        var stack = new FlowLayoutPanel
        {
            AutoSize = true,
            FlowDirection = FlowDirection.TopDown,
            WrapContents = false,
            BackColor = Color.Transparent
        };

        var centerRing = new FlowLayoutPanel { AutoSize = true, Anchor = AnchorStyles.Top };
        centerRing.Controls.Add(ringPanel);

        var centerTitle = new FlowLayoutPanel { AutoSize = true, Anchor = AnchorStyles.Top };
        centerTitle.Controls.Add(titleLabel);

        stack.Controls.Add(centerRing);
        stack.Controls.Add(centerTitle);
        contentPanel.Controls.Add(stack);

        // Center everything
        var centerLayout = new TableLayoutPanel
        {
            Dock = DockStyle.Fill,
            ColumnCount = 1,
            BackColor = Color.Transparent
        };
        centerLayout.RowStyles.Add(new RowStyle(SizeType.Percent, 50));
        centerLayout.RowStyles.Add(new RowStyle(SizeType.AutoSize));
        centerLayout.RowStyles.Add(new RowStyle(SizeType.Percent, 50));
        centerLayout.Controls.Add(new Panel { BackColor = Color.Transparent }, 0, 0);
        centerLayout.Controls.Add(contentPanel, 0, 1);
        centerLayout.Controls.Add(new Panel { BackColor = Color.Transparent }, 0, 2);

        loader.Controls.Add(centerLayout);
        form.Controls.Add(loader);
        loader.BringToFront();

        // =============================
        // WEBVIEW INIT
        // =============================
        webView.CoreWebView2InitializationCompleted += (_, __) =>
        {
            var basePath = Path.Combine(AppContext.BaseDirectory, "web");
            webView.CoreWebView2.Settings.AreDevToolsEnabled = false;
            webView.CoreWebView2.Settings.AreDefaultContextMenusEnabled = false;

            webView.CoreWebView2.SetVirtualHostNameToFolderMapping(
                "app",
                basePath,
                CoreWebView2HostResourceAccessKind.DenyCors
            );

            webView.CoreWebView2.NavigationCompleted += (_, __) =>
            {
                ringTimer.Stop();

                // Fade out animation
                var fadeTimer = new Timer { Interval = 20 };
                int opacity = 255;
                fadeTimer.Tick += (s, e) =>
                {
                    opacity -= 15;
                    if (opacity <= 0)
                    {
                        fadeTimer.Stop();
                        loader.Visible = false;
                    }
                    else
                    {
                        loader.BackColor = Color.FromArgb(opacity, 255, 255, 255);
                    }
                };
                fadeTimer.Start();
            };

            webView.CoreWebView2.Navigate("https://app/index.html");
        };

        webView.EnsureCoreWebView2Async();
        Application.Run(form);
    }
}

// =============================
// DOUBLE BUFFERED PANEL
// =============================
public class DoubleBufferedPanel : Panel
{
    public DoubleBufferedPanel()
    {
        SetStyle(ControlStyles.OptimizedDoubleBuffer |
                 ControlStyles.AllPaintingInWmPaint |
                 ControlStyles.UserPaint, true);
        UpdateStyles();
    }
}
