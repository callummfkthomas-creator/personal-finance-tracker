# Running it in Australia, on Windows

This fork of the tracker is set up for Australian banks and dollars. This page
covers what's different from the original and how to get it running on a
Windows PC.

## What's different in this fork

- **Money shows in Australian dollars** and dates are worded the Australian
  way ("Friday 27 November"). Both come from `src/lib/locale.ts`, so the whole
  app can be switched by editing two lines there.
- **Statement dates are read day first.** When a file's dates could go either
  way (03/04/2026), they are read as 3 April. The import preview still shows
  a warning with a **Switch** button if a file turns out to be month first.
- **A recognised bank keeps its own date order** even if you change another
  import setting, such as the number of junk rows to skip.
- **ubank statements import with no questions.** The tracker recognises
  ubank's CSV columns and reads dates written like "01 Oct 2026".

The budget, bills, goals, net worth, debt and forecast features are unchanged.

## Bank sync isn't available here

The original's automatic bank sync uses SimpleFIN, which only connects to US
and Canadian banks. Skip **Settings → Connections**; import statements instead.

## Setting it up on Windows

You only do this once.

1. **Install Git for Windows** from <https://git-scm.com/download/win>,
   accepting the defaults.
2. **Install Node.js version 24** from <https://nodejs.org/en/download>. Pick
   version 24 rather than whatever is newest, because 24 is what this app is
   tested on. Accept the defaults.
3. **Open a terminal.** Press Start, type `PowerShell`, and open it.
4. **Download your fork** (swap in your GitHub username). This puts it in
   your user folder rather than Documents, which OneDrive may sync:

   ```
   cd $HOME
   git clone https://github.com/YOUR-USERNAME/personal-finance-tracker.git
   cd personal-finance-tracker
   ```

5. **Install the app's parts:**

   ```
   npm.cmd install --ignore-scripts
   ```

   Use `npm.cmd` rather than `npm`, because PowerShell can block plain `npm`.
   `--ignore-scripts` stops npm trying to compile the database engine from
   source (which needs Python and Visual Studio); a ready-made Windows copy
   already comes with it.

6. **Optional: try it with fake data first.** `npm.cmd run seed` fills the app
   with three months of made-up transactions so you can click around. It
   **wipes the database**, so only do this before importing anything real.
   Delete `data\finance.db` afterwards to start fresh.

## Running it day to day

In PowerShell, from the `personal-finance-tracker` folder:

```
cd $HOME\personal-finance-tracker
npm.cmd run app
```

The first run builds the app, which takes a minute or two. It then opens in its
own window (Edge or Chrome). Leave the PowerShell window open while you use the
app, because closing it stops the app.

Your data lives in `data\finance.db`. `npm.cmd run backup` snapshots it into
`data\backups\`, and every import also takes a backup first.

## Getting updates

When there are new changes on your fork:

```
cd $HOME\personal-finance-tracker
git pull
npm.cmd install --ignore-scripts
npm.cmd run app
```

## Importing from ubank

In the ubank app, open your Spend, Bills or Save account, tap the settings icon
at the top right, choose **Statements**, pick one and download it as **CSV**.
Get the file onto your PC and drop it on the tracker's **Import** page.

The tracker recognises the file from its columns (Date, Description, Debit,
Credit, Balance), so it imports without questions. Import the CSV exactly as
ubank gave it: opening and re-saving it in Excel or Google Sheets can change
the columns or dates. If the tracker ever doesn't recognise a file, the mapping
wizard opens instead: pick the date, description, debit and credit columns,
check the preview, and it will remember that layout next time.

## Reaching it from your phone or your partner's

`docs/HOUSEHOLD.md` explains how to put the app behind Cloudflare Access so
only the Google accounts you list can open it. The app has no login of its own,
so **never open port 3000 to the internet directly**.
