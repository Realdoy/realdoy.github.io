(()=>{
const $=q=>document.querySelector(q);
const {T,put,say}=seekLanguage;
const templates={"restaurants": {"category": "Restaurant", "name": "Sole e Sale", "location": "Luxembourg · Restaurant", "heading": "A table in the sun.", "intro": "Handmade pasta, market vegetables and long afternoons in the city.", "action": "Explore the menu", "font": "serif", "reverse": false, "phone": "", "hours": "", "email": "", "alt": "", "language": "en", "paper": "#ffdf95", "ink": "#762818", "image": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MDAgMzkwIiBjb2xvcj0iIzc2MjgxOCI+PGNpcmNsZSBjeD0iMjUwIiBjeT0iMTk1IiByPSIxNjkiIGZpbGw9IiNmZmY0ZDkiLz48Y2lyY2xlIGN4PSIyNTAiIGN5PSIxOTUiIHI9IjEzNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMjI2NDRiIiBzdHJva2Utd2lkdGg9IjQiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMTggMjUwIDE5NSkiPjxwYXRoIGQ9Ik0xNTUgMTM1IHEzOCAtNDggOTUgMCB0OTUgMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZGY4NTIyIiBzdHJva2Utd2lkdGg9IjE1IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTU1IDE2NCBxMzggLTQ4IDk1IDAgdDk1IDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2RmODUyMiIgc3Ryb2tlLXdpZHRoPSIxNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTE1NSAxOTMgcTM4IC00OCA5NSAwIHQ5NSAwIiBmaWxsPSJub25lIiBzdHJva2U9IiNkZjg1MjIiIHN0cm9rZS13aWR0aD0iMTUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik0xNTUgMjIyIHEzOCAtNDggOTUgMCB0OTUgMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZGY4NTIyIiBzdHJva2Utd2lkdGg9IjE1IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTU1IDI1MSBxMzggLTQ4IDk1IDAgdDk1IDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2RmODUyMiIgc3Ryb2tlLXdpZHRoPSIxNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTE1NSAyODAgcTM4IC00OCA5NSAwIHQ5NSAwIiBmaWxsPSJub25lIiBzdHJva2U9IiNkZjg1MjIiIHN0cm9rZS13aWR0aD0iMTUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxnIGZpbGw9IiNjNjM3MWIiPjxjaXJjbGUgY3g9IjIwNSIgY3k9IjE0MCIgcj0iMjQiLz48Y2lyY2xlIGN4PSIzMDAiIGN5PSIyNTAiIHI9IjI1Ii8+PGNpcmNsZSBjeD0iMTc1IiBjeT0iMjIxIiByPSIxNyIvPjwvZz48cGF0aCBmaWxsPSIjMjg3NzQ2IiBkPSJNMjUwIDE4OXEtNzUtNzIgMC05MHEzNiA0MiAwIDkwcTMyLTc2IDg2LTQ3cS01IDYwLTg2IDQ3Ii8+PC9nPjwvc3ZnPg==", "items": [{"name": "To start", "detail": "Burrata, grilled peach and basil oil · €12"}, {"name": "Pasta", "detail": "Lemon tagliatelle with summer courgettes · €19"}, {"name": "Dessert", "detail": "Espresso granita and whipped cream · €8"}]}, "barbers": {"category": "Barber", "name": "Line No. 8", "location": "Luxembourg · Barber", "heading": "Clean lines. Sharp cuts.", "intro": "Precision fades, scissor cuts and beard work. Take a seat in the chair.", "action": "Find your cut", "font": "bold", "reverse": true, "phone": "", "hours": "", "email": "", "alt": "", "language": "en", "paper": "#1c302c", "ink": "#e3ff88", "image": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MDAgMzkwIiBjb2xvcj0iI2UzZmY4OCI+PGcgdHJhbnNmb3JtPSJyb3RhdGUoMjIgMjUwIDIwMCkiPjxyZWN0IHg9IjE3NiIgeT0iNTIiIHdpZHRoPSIxNDgiIGhlaWdodD0iMjg2IiByeD0iNzAiIGZpbGw9IiNmYWY3ZGYiLz48Y2xpcFBhdGggaWQ9InBvbGUiPjxyZWN0IHg9IjE4NiIgeT0iOTIiIHdpZHRoPSIxMjgiIGhlaWdodD0iMjEwIi8+PC9jbGlwUGF0aD48ZyBjbGlwLXBhdGg9InVybCgjcG9sZSkiPjxwYXRoIGQ9Ik0xNzAgOTdsMTY2IC04NSIgc3Ryb2tlPSIjZDg0NzMyIiBzdHJva2Utd2lkdGg9IjI4Ii8+PHBhdGggZD0iTTE3MCAxNDNsMTY2IC04NSIgc3Ryb2tlPSIjMWMzMDJjIiBzdHJva2Utd2lkdGg9IjI4Ii8+PHBhdGggZD0iTTE3MCAxODlsMTY2IC04NSIgc3Ryb2tlPSIjZDg0NzMyIiBzdHJva2Utd2lkdGg9IjI4Ii8+PHBhdGggZD0iTTE3MCAyMzVsMTY2IC04NSIgc3Ryb2tlPSIjMWMzMDJjIiBzdHJva2Utd2lkdGg9IjI4Ii8+PHBhdGggZD0iTTE3MCAyODFsMTY2IC04NSIgc3Ryb2tlPSIjZDg0NzMyIiBzdHJva2Utd2lkdGg9IjI4Ii8+PHBhdGggZD0iTTE3MCAzMjdsMTY2IC04NSIgc3Ryb2tlPSIjMWMzMDJjIiBzdHJva2Utd2lkdGg9IjI4Ii8+PHBhdGggZD0iTTE3MCAzNzNsMTY2IC04NSIgc3Ryb2tlPSIjZDg0NzMyIiBzdHJva2Utd2lkdGg9IjI4Ii8+PC9nPjxwYXRoIGQ9Ik0xNjQgODJoMTcyTTE2NCAzMDloMTcyIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9nPjwvc3ZnPg==", "items": [{"name": "Classic cut", "detail": "Wash, scissor cut and finish · 35 min · €32"}, {"name": "Skin fade", "detail": "Consultation, fade and texture · 45 min · €38"}, {"name": "Beard shape", "detail": "Trim and hot towel finish · 20 min · €18"}]}, "garages": {"category": "Garage", "name": "Apex Motorhaus", "location": "Luxembourg · Garage", "heading": "Back on the road.", "intro": "Straightforward servicing for daily drivers. See what to bring before you visit.", "action": "Plan a visit", "font": "bold", "reverse": false, "phone": "", "hours": "", "email": "", "alt": "", "language": "en", "paper": "#c9ddff", "ink": "#132e64", "image": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MDAgMzkwIiBjb2xvcj0iIzEzMmU2NCI+PGNpcmNsZSBjeD0iMjUyIiBjeT0iMTc3IiByPSIxNTMiIGZpbGw9IiNmZjY5NDQiLz48cGF0aCBkPSJNMjIgMjg0aDQ1NiIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iOCIvPjxwYXRoIGQ9Ik0zOCAyNDNsMTQtNTEgODgtMTYgNjgtNjJoMTI1bDUzIDY2IDY2IDIxIDE1IDQ5SDM4WiIgZmlsbD0iI2ZmZmJlYyIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iOCIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE2NiAxNzRsNDktNDhoMzl2NDh6bTEwMCAwdi00OGg2MWwzOSA0OHoiLz48cGF0aCBzdHJva2U9IiNmZjY5NDQiIHN0cm9rZS13aWR0aD0iMTAiIGQ9Ik00NyAyMTVoNDA2Ii8+PGcgZmlsbD0iY3VycmVudENvbG9yIj48Y2lyY2xlIGN4PSIxMzIiIGN5PSIyNDYiIHI9IjQ2Ii8+PGNpcmNsZSBjeD0iMzc2IiBjeT0iMjQ2IiByPSI0NiIvPjwvZz48cGF0aCBkPSJNMTMyIDI0NmgxbTI0MyAwaDEiIHN0cm9rZT0iI2ZmZjlkZiIgc3Ryb2tlLXdpZHRoPSIzNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+", "items": [{"name": "Annual service", "detail": "Bring the service record and current mileage. Allow a morning for the visit."}, {"name": "Tyre change", "detail": "Tell us the tyre size and whether you need storage for the old set."}, {"name": "Inspection preparation", "detail": "Bring the vehicle papers and any previous inspection notes."}]}, "construction": {"category": "Construction", "name": "Form + Field", "location": "Luxembourg · Construction", "heading": "Room to live.", "intro": "Renovations and timber extensions that bring daylight into older houses.", "action": "Explore projects", "font": "clean", "reverse": true, "phone": "", "hours": "", "email": "", "alt": "", "language": "en", "paper": "#e7e2d5", "ink": "#393b2e", "image": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MDAgMzkwIiBjb2xvcj0iIzM5M2IyZSI+PGNpcmNsZSBjeD0iMzUwIiBjeT0iMTExIiByPSI4OSIgZmlsbD0iI2RmNzg1MCIvPjxwYXRoIGZpbGw9IiNmZGZjZjMiIGQ9Ik01MiAzMTFWMTQzTDE3NyA0M2wxMjAgMTAwdjE2OFoiLz48cGF0aCBmaWxsPSIjYmJhMTdiIiBkPSJNMTc3IDQzaDEyOGwxMjMgMTAwSDI5N1oiLz48cGF0aCBmaWxsPSIjN2U4ZDc3IiBkPSJNMjk3IDE0M2gxMzF2MTY4SDI5N1oiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik05MyAzMTF2LTg5YTQyIDQyIDAgMCAxIDg0IDB2ODl6bTExOC0xMjBoNDh2NjJoLTQ4em0xMTItMTJoODF2OTBoLTgxeiIvPjxwYXRoIGQ9Ik0yOCAzMTJoNDQ0IiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSI3Ii8+PC9zdmc+", "items": [{"name": "Courtyard kitchen", "detail": "A new opening connects a narrow townhouse kitchen to a shared courtyard. Oak joinery frames the garden."}, {"name": "Attic studio", "detail": "Two roof windows and built-in storage turn an unused attic into a quiet workspace."}, {"name": "Garden room", "detail": "A timber extension adds a dining space without blocking the kitchen windows."}]}, "florists": {"category": "Florist", "name": "Petal Post", "location": "Luxembourg · Florist", "heading": "Flowers for the good days.", "intro": "Small batches of seasonal stems, tied by hand every morning.", "action": "Pick a bouquet", "font": "serif", "reverse": false, "phone": "", "hours": "", "email": "", "alt": "", "language": "en", "paper": "#f9d1e4", "ink": "#70204b", "image": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MDAgMzkwIiBjb2xvcj0iIzcwMjA0YiI+PHBhdGggZD0iTTI1MCAzMzBMMTQ1IDEzNW0xMDUgMTk1bDk3LTE5Nm0tOTcgMTk2Vjg4IiBzdHJva2U9IiMxODYzNGMiIHN0cm9rZS13aWR0aD0iMTAiLz48cGF0aCBmaWxsPSIjMTg2MzRjIiBkPSJNMjQ1IDMwM1ExMDQgMzAwIDk0IDIyMnExMjUtOCAxNTEgODFtMCAwcTMxLTkyIDE2Ni05MS0yMSA5OS0xNjYgOTEiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMzggMTQ2KSI+PGVsbGlwc2UgY3k9Ii0zOSIgcng9IjIzIiByeT0iMzYiIHRyYW5zZm9ybT0icm90YXRlKDApIiBmaWxsPSIjYzczMDU0Ii8+PGVsbGlwc2UgY3k9Ii0zOSIgcng9IjIzIiByeT0iMzYiIHRyYW5zZm9ybT0icm90YXRlKDQ1KSIgZmlsbD0iI2M3MzA1NCIvPjxlbGxpcHNlIGN5PSItMzkiIHJ4PSIyMyIgcnk9IjM2IiB0cmFuc2Zvcm09InJvdGF0ZSg5MCkiIGZpbGw9IiNjNzMwNTQiLz48ZWxsaXBzZSBjeT0iLTM5IiByeD0iMjMiIHJ5PSIzNiIgdHJhbnNmb3JtPSJyb3RhdGUoMTM1KSIgZmlsbD0iI2M3MzA1NCIvPjxlbGxpcHNlIGN5PSItMzkiIHJ4PSIyMyIgcnk9IjM2IiB0cmFuc2Zvcm09InJvdGF0ZSgxODApIiBmaWxsPSIjYzczMDU0Ii8+PGVsbGlwc2UgY3k9Ii0zOSIgcng9IjIzIiByeT0iMzYiIHRyYW5zZm9ybT0icm90YXRlKDIyNSkiIGZpbGw9IiNjNzMwNTQiLz48ZWxsaXBzZSBjeT0iLTM5IiByeD0iMjMiIHJ5PSIzNiIgdHJhbnNmb3JtPSJyb3RhdGUoMjcwKSIgZmlsbD0iI2M3MzA1NCIvPjxlbGxpcHNlIGN5PSItMzkiIHJ4PSIyMyIgcnk9IjM2IiB0cmFuc2Zvcm09InJvdGF0ZSgzMTUpIiBmaWxsPSIjYzczMDU0Ii8+PGNpcmNsZSByPSIyMyIgZmlsbD0iI2ZmY2Q1NiIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNTcgMTQ2KSI+PGVsbGlwc2UgY3k9Ii0zOSIgcng9IjIzIiByeT0iMzYiIHRyYW5zZm9ybT0icm90YXRlKDApIiBmaWxsPSIjZWY3MjQ2Ii8+PGVsbGlwc2UgY3k9Ii0zOSIgcng9IjIzIiByeT0iMzYiIHRyYW5zZm9ybT0icm90YXRlKDQ1KSIgZmlsbD0iI2VmNzI0NiIvPjxlbGxpcHNlIGN5PSItMzkiIHJ4PSIyMyIgcnk9IjM2IiB0cmFuc2Zvcm09InJvdGF0ZSg5MCkiIGZpbGw9IiNlZjcyNDYiLz48ZWxsaXBzZSBjeT0iLTM5IiByeD0iMjMiIHJ5PSIzNiIgdHJhbnNmb3JtPSJyb3RhdGUoMTM1KSIgZmlsbD0iI2VmNzI0NiIvPjxlbGxpcHNlIGN5PSItMzkiIHJ4PSIyMyIgcnk9IjM2IiB0cmFuc2Zvcm09InJvdGF0ZSgxODApIiBmaWxsPSIjZWY3MjQ2Ii8+PGVsbGlwc2UgY3k9Ii0zOSIgcng9IjIzIiByeT0iMzYiIHRyYW5zZm9ybT0icm90YXRlKDIyNSkiIGZpbGw9IiNlZjcyNDYiLz48ZWxsaXBzZSBjeT0iLTM5IiByeD0iMjMiIHJ5PSIzNiIgdHJhbnNmb3JtPSJyb3RhdGUoMjcwKSIgZmlsbD0iI2VmNzI0NiIvPjxlbGxpcHNlIGN5PSItMzkiIHJ4PSIyMyIgcnk9IjM2IiB0cmFuc2Zvcm09InJvdGF0ZSgzMTUpIiBmaWxsPSIjZWY3MjQ2Ii8+PGNpcmNsZSByPSIyMyIgZmlsbD0iI2ZmY2Q1NiIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNDcgOTIpIj48ZWxsaXBzZSBjeT0iLTM5IiByeD0iMjMiIHJ5PSIzNiIgdHJhbnNmb3JtPSJyb3RhdGUoMCkiIGZpbGw9IiNmZmZhZWQiLz48ZWxsaXBzZSBjeT0iLTM5IiByeD0iMjMiIHJ5PSIzNiIgdHJhbnNmb3JtPSJyb3RhdGUoNDUpIiBmaWxsPSIjZmZmYWVkIi8+PGVsbGlwc2UgY3k9Ii0zOSIgcng9IjIzIiByeT0iMzYiIHRyYW5zZm9ybT0icm90YXRlKDkwKSIgZmlsbD0iI2ZmZmFlZCIvPjxlbGxpcHNlIGN5PSItMzkiIHJ4PSIyMyIgcnk9IjM2IiB0cmFuc2Zvcm09InJvdGF0ZSgxMzUpIiBmaWxsPSIjZmZmYWVkIi8+PGVsbGlwc2UgY3k9Ii0zOSIgcng9IjIzIiByeT0iMzYiIHRyYW5zZm9ybT0icm90YXRlKDE4MCkiIGZpbGw9IiNmZmZhZWQiLz48ZWxsaXBzZSBjeT0iLTM5IiByeD0iMjMiIHJ5PSIzNiIgdHJhbnNmb3JtPSJyb3RhdGUoMjI1KSIgZmlsbD0iI2ZmZmFlZCIvPjxlbGxpcHNlIGN5PSItMzkiIHJ4PSIyMyIgcnk9IjM2IiB0cmFuc2Zvcm09InJvdGF0ZSgyNzApIiBmaWxsPSIjZmZmYWVkIi8+PGVsbGlwc2UgY3k9Ii0zOSIgcng9IjIzIiByeT0iMzYiIHRyYW5zZm9ybT0icm90YXRlKDMxNSkiIGZpbGw9IiNmZmZhZWQiLz48Y2lyY2xlIHI9IjIzIiBmaWxsPSIjZmZjZDU2Ii8+PC9nPjxwYXRoIGZpbGw9IiM3MDMwNTUiIGQ9Ik0xODIgMjc0aDEzNmwtMjQgOTBoLTg4eiIvPjwvc3ZnPg==", "items": [{"name": "Thank you", "detail": "A loose bunch of garden flowers in warm tones · €28"}, {"name": "Birthday", "detail": "A bright arrangement of seasonal favourites · €45"}, {"name": "Wedding", "detail": "Bring a date, colour palette and guest count for a personal estimate."}]}, "fitness": {"category": "Fitness studio", "name": "Orbit Club", "location": "Luxembourg · Fitness studio", "heading": "Move at your pace.", "intro": "Small classes, patient coaching and a place to start at every level.", "action": "Find a class", "font": "bold", "reverse": true, "phone": "", "hours": "", "email": "", "alt": "", "language": "en", "paper": "#352464", "ink": "#ffd85b", "image": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MDAgMzkwIiBjb2xvcj0iI2ZmZDg1YiI+PGNpcmNsZSBjeD0iMjUwIiBjeT0iMTg1IiByPSIxNTQiIGZpbGw9IiNhNzk0ZmYiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMjkgMjUwIDE4NSkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PHBhdGggZD0iTTQzIDE4NWg0MTQiIHN0cm9rZT0iI2ZmZjhkNSIgc3Ryb2tlLXdpZHRoPSIyOCIvPjxwYXRoIGQ9Ik0xMzAgOTJ2MTg2TTM3MCA5MnYxODZNNzggMTMydjEwNk00MjIgMTMydjEwNiIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iNDUiLz48L2c+PHBhdGggZmlsbD0iI2ZmZjhkNSIgZD0iTTQwMSAyOWw4IDM0IDMyIDktMzIgOC04IDM0LTEwLTM0LTMxLTggMzEtOVoiLz48L3N2Zz4=", "items": [{"name": "Start gently", "detail": "Foundations · Monday 18:00 · 40 min. Bring water and comfortable shoes."}, {"name": "Build strength", "detail": "Strength circuit · Wednesday 19:00 · 50 min. Equipment provided."}, {"name": "Improve mobility", "detail": "Sunday stretch · Sunday 10:00 · 45 min. Bring a mat."}]}};
// Generates an independent one-file website. All values from the editor are text.
const safe = value => String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderSite(d,base) {
 const color=(key)=>/^#[0-9a-f]{6}$/i.test(d[key])?d[key]:base[key];
 const image=/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.photo)?d.photo:base.image;
 const font=d.font==='serif'?'normal 400 1em Georgia,serif':d.font==='bold'?'italic 850 1em system-ui':'normal 550 1em system-ui';
 const curve=({arch:'50% 50% 0 0',oval:'50%',square:'0'})[d.curve]||'20px'
 const css=`
 *{box-sizing:border-box}
 body{margin:0}
 .site{background:${color("paper")};color:${color("ink")};font:17px/1.5 system-ui,sans-serif;letter-spacing:normal;overflow-wrap:anywhere;container-type:inline-size}
 .wrap{max-width:1180px;padding:0 6%;margin:auto}
 .brand,.bottom{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:24px 0}
 .brand{border-bottom:1px solid}
 .brand b{font-size:clamp(23px,3cqw,38px);letter-spacing:-.05em;line-height:1.2}
 .hero{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:5%;padding:6% 0}
 .hero>div{min-width:0}
 h1,h2{font:${font};letter-spacing:-.052em;line-height:1.02;margin:0;text-wrap:balance}
 h1{font-size:clamp(38px,7cqw,89px);text-transform:${d.font==='bold'?'uppercase':'none'}}
 h2{font-size:clamp(30px,4cqw,55px);margin-bottom:26px}
 p{margin:18px 0 25px;white-space:pre-line}
 .hero p{font-size:clamp(18px,2cqw,24px)}
 img{display:block;width:100%;max-height:490px;object-fit:${image===base.image?'contain':'cover'};border-radius:20px;order:${(d.layout==='swapped'?!base.reverse:base.reverse)?'-1':'0'}}
 .offer{padding:42px 0;border-top:1px solid}
 details{border-top:1px solid;padding:16px 0}
 summary{font-size:clamp(19px,2cqw,25px);font-weight:600;cursor:pointer}
 details p{max-width:55ch;margin:12px 0}
 a{color:inherit;text-underline-offset:4px}
 .action{display:inline-block;background:${color('ink')};color:${color('paper')};border-radius:42px;padding:14px 24px;text-decoration:none;font-weight:650}
 .action:hover{text-decoration:underline}
 .bottom{border-top:1px solid}
 .bottom p{margin:0}
 ${d.layout==='poster'?'.hero{display:flex;flex-direction:column;text-align:center;gap:32px}.hero img{order:0;max-height:420px}.hero p{max-width:54ch;margin:22px auto}':''}
 .hero img{border-radius:${curve}}
 .hero h1{font-size:${d.scale==='large'?'clamp(43px,8.6cqw,110px)':d.scale==='small'?'clamp(30px,5cqw,64px)':'clamp(36px,6.6cqw,84px)'}}
 .action{border:1.5px solid ${color('ink')};margin:4px 8px 4px 0;border-radius:${d.shape==='sharp'?'0':'48px'}}
 .secondary${d.shape==='line'?',.action':''}{background:transparent;color:inherit}
 .story,.testimonial{padding:42px 0;border-top:1px solid}
 .story p{font-size:clamp(18px,2.4cqw,29px);max-width:56ch}
 blockquote{margin:0 auto 15px;max-width:34ch;font-size:clamp(23px,3.8cqw,42px);letter-spacing:-.03em;white-space:pre-line}
 .testimonial{text-align:center}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:16px}
 .cards article{border:1px solid;border-radius:16px;padding:20px}.cards h3{margin:0;font-size:22px}
 ${d.layout==='center'?'.hero{display:flex;flex-direction:column;gap:26px;text-align:center}.hero p{margin-inline:auto;max-width:52ch}.hero img{order:-1;max-height:300px}':''}
 ${d.layout==='text'?'.hero{display:block}.hero img{display:none}.hero p{max-width:54ch}':''}
 @container (max-width:680px){.hero{grid-template-columns:minmax(0,1fr);gap:24px;padding:32px 0}img{order:0;max-height:280px}.brand{padding:18px 0}.offer{padding:28px 0}}
 `;
 const rows=d.services==="hide"?"":d.items.map((row,i)=>row.name.trim()?d.services==='cards'?`<article><h3>${safe(row.name)}</h3><p>${safe(row.detail)}</p></article>`:`<details${i===0?' open':''}><summary>${safe(row.name)}</summary><p>${safe(row.detail)}</p></details>`:'').join('');
 const email=d.email.trim();
 const phone=d.phone.replace(/[^+0-9]/g,'');
 const about=d.story?`<section class="story">${d.aboutTitle?'<h2>'+safe(d.aboutTitle)+'</h2>':''}<p>${safe(d.story)}</p></section>`:''
 const quote=d.quote?`<section class="testimonial"><blockquote>“${safe(d.quote)}”</blockquote>${safe(d.author)}</section>`:''
 let destination=''
 try{const u=new URL(d.destination);if(u.protocol==='https:')destination=u.href}catch{}
 const markup=`<div class="site"><div class="wrap">
 <header class="brand"><b>${safe(d.name)}</b><span>${safe(d.location)}</span></header>
 <main><section class="hero"><div><h1>${safe(d.heading)}</h1><p>${safe(d.intro)}</p>
 ${rows?`<a class="action" href="#services">${safe(d.action||'Learn more')} ↓</a>`:''}${destination&&d.cta?`<a class="action secondary" href="${safe(destination)}">${safe(d.cta)}</a>`:''}</div>
 <img src="${image}" alt="${safe(d.alt)}"></section>
 ${d.sequence!=='last'?about:''}
 ${rows?`<section class="offer"  id="services"><h2>${safe(d.action||'Services')}</h2><div class="${d.services==='cards'?'cards':'rows'}">${rows}</div></section>`:''}${d.sequence==='last'?about:''}${quote}</main>
 <footer class="bottom"><p>${safe(d.hours||d.name)}</p>
 ${phone?`<a href="tel:${phone}">${safe(d.phone)}</a>`:''}
 ${email?`<a href="mailto:${safe(encodeURIComponent(email).replace('%40','@'))}">${safe(email)}</a>`:''}</footer>
 </div></div>`;
 const html=`<!doctype html>
<html lang="${['en','fr','de','lb'].includes(d.language)?d.language:'en'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safe(d.name)} · ${safe(d.location)}</title><meta name="description" content="${safe(d.intro)}">
<style>${css}</style></head><body>${markup}</body></html>`;
 return {css,markup,html};
}
// One stored ZIP entry, with a central directory and CRC-32. No remote library.
function packageSite(html) {
 const enc=new TextEncoder(),name=enc.encode("index.html"),data=enc.encode(html);
 let crc=0xffffffff;
 for(const byte of data){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 crc^=0xffffffff;
 const header=new Uint8Array(30),directory=new Uint8Array(46),end=new Uint8Array(22);
 function fields(buf,offset,...pairs){const v=new DataView(buf.buffer);for(const n of pairs){if(Array.isArray(n)){v.setUint32(offset,n[0],true);offset+=4}else{v.setUint16(offset,n,true);offset+=2}}}
 const common=[20,0,0,0,33,[crc],[data.length],[data.length],name.length,0];
 fields(header,0,[0x04034b50],...common);
 fields(directory,0,[0x02014b50],20,...common);
 fields(end,0,[0x06054b50],0,0,1,1,[46+name.length],[30+name.length+data.length],0);
 return new Blob([header,name,data,directory,name,end],{type:"application/zip"});
}

 const dialog=$("#builder"),fields=$("#edfields"),pick=$("#templatePick"),status=$("#edstatus");
 const preview=$("#edpreview").attachShadow({mode:'open'});
 const sheet=new CSSStyleSheet();preview.adoptedStyleSheets=[sheet];
 const options={scale:'normal',curve:'round',shape:'pill',services:'list',cta:'',destination:'',aboutTitle:'',story:'',sequence:'first',quote:'',author:''}
 const keys=[...Object.keys(options),"name" ,"heading","intro","action","location","paper","ink","font","phone","email","hours","alt","language","layout"];
 const drafts=new Map();
 let id="",draft,latest,photoBusy=false;
 const selected=new URLSearchParams(location.search).get("template");
 for(const [key,item] of Object.entries(templates)){
  const option=new Option("",key);put(option,"{category} · {name}",{category:()=>T(item.category),name:item.name});pick.add(option);
 }
 function save(){
  for(const key of keys)draft[key]=fields.elements.namedItem(key).value;
  draft.items=Array.from($("#editems").children,row=>({name:row.querySelector("input").value,detail:row.querySelector("textarea").value}));
  drafts.set(id,draft);
  if(cloud.has(id)){put(status,'Unsaved changes');paint();snapshot();return}
  try{sessionStorage.setItem("seek-draft-v1:"+id,JSON.stringify(draft));put(status,"Changes in this tab · Save to keep")}
  catch{put(status,"Storage full or unavailable. Download your ZIP before leaving.")}
  paint();snapshot();
 }
 function paint(){
  latest=renderSite(draft,templates[id]);
  sheet.replaceSync(latest.css+' h1,.hero p,.hero img,.brand b,.brand span,.bottom p,.offer h2{cursor:pointer} :is(h1,.hero p,.hero img,.brand b,.brand span,.bottom p,.offer h2):hover{outline:2px dashed currentColor;outline-offset:4px}');
  preview.innerHTML=latest.markup;enhance();
  preview.querySelectorAll("a").forEach(a=>a.onclick=e=>{
   e.preventDefault();if(a.classList.contains("secondary"))return tab(4,fields.elements.namedItem("cta"));if(a.hash==="#services")preview.querySelector("#services").scrollIntoView({block:"nearest"});
  });
 }
 function addRow(row){
  const box=document.createElement("fieldset");
  box.innerHTML='<label>Item<input maxlength="95"></label><label>Description or price<textarea maxlength="480" rows="2"></textarea></label><button type="button">Remove item</button>';
  box.querySelector("input").value=row.name;box.querySelector("textarea").value=row.detail;
  box.querySelector("button").onclick=()=>{box.remove();save()};
  for(const dir of [-1,1]){
    const move=document.createElement('button');move.type="button";move.textContent=dir<0?"↑":"↓";move.setAttribute("aria-label",dir<0?"Move up":"Move down")
    move.onclick=()=>{const other=dir<0?box.previousElementSibling:box.nextElementSibling;if(!other)return;if(dir<0)other.before(box);else other.after(box);save()};box.append(move)
  }
  say(box);$("#editems").append(box);return box;
 }
 function loadTemplate(key,reset=false){
  id=pick.value=key;
  const {image,...defaults}=templates[key];defaults.layout='original';
  draft=reset?null:drafts.get(key);
  if(!draft&&!reset)try{
   const stored=JSON.parse((!new URLSearchParams(location.search).has("saved")&&sessionStorage.getItem("seek-draft-v1:"+key))||localStorage.getItem("seek-project:"+key));
   if(stored){stored.layout ||= "original";for(const [k,v] of Object.entries(options))stored[k]??=v;}if(stored&&Array.isArray(stored.items)&&stored.items.every(x=>typeof x.name==='string'&&typeof x.detail==='string')&&keys.every(k=>typeof stored[k]==='string'))draft=stored;
  }catch{}
  put(status,draft?"Draft restored · Save to keep changes":"Sample content · edit to get started");
  draft={...options,...(draft||structuredClone(defaults))};
  for(const name of keys)fields.elements.namedItem(name).value=draft[name];
  $("#edphoto").value="";
  $("#editems").replaceChildren();draft.items.forEach(addRow);paint();stack=[];cursor=-1;snapshot();linkProject();
 }
 fields.oninput=e=>{if(e.target!==pick&&e.target!==$("#edphoto"))save()};
 fields.onsubmit=e=>e.preventDefault();
 fields.addEventListener("invalid",e=>{const box=e.target.closest("details");if(box)box.open=true},true);
 pick.onchange=()=>loadTemplate(pick.value);
 $("#edadd").onclick=()=>{addRow({name:"",detail:""}).querySelector('input').focus();save()};
 $("#edreset").onclick=()=>{if(confirm(T("Discard edits to this template and restore its sample content?"))){loadTemplate(id,true);save()}};
 $("#edremove").onclick=()=>{delete draft.photo;$("#edphoto").value="";fields.elements.namedItem("alt").value="";save()};
 $("#edphoto").onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  photoBusy=true;pick.disabled=$("#edreset").disabled=$("#edremove").disabled=e.target.disabled=true;
  try{
   if(file.size>10000000||!["image/png","image/jpeg","image/webp"].includes(file.type))throw Error();
   const bitmap=await createImageBitmap(file),scale=Math.min(1,1400/Math.max(bitmap.width,bitmap.height));
   const canvas=document.createElement("canvas");
   canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
   const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
   draft.photo=canvas.toDataURL("image/jpeg",.84);save();
  }catch{e.target.value="";alert(T("Choose a JPEG, PNG or WebP under 10 MB."))}
  finally{photoBusy=false;pick.disabled=$("#edreset").disabled=$("#edremove").disabled=e.target.disabled=false}
 };
 function size(narrow){
  $("#edpreview").classList.toggle("narrow",narrow);
  $("#edwide").setAttribute("aria-pressed",!narrow);$("#ednarrow").setAttribute("aria-pressed",narrow);
 }
 $("#edwide").onclick=()=>size(false);$("#ednarrow").onclick=()=>size(true);
 function file(){
  if(photoBusy){alert(T("Wait for the photo to finish loading."));return}
  if(!fields.checkValidity()){
    const item=fields.querySelector(':invalid:not(fieldset)')
    const index=sections.indexOf(item?.closest('details'));if(index>=0)tab(index,item)
    fields.reportValidity();return
  }
  save();
  if(draft.ink===draft.paper){alert(T("Choose different text and background colors."));return}
  return new File([packageSite(latest.html)],id+"-website.zip",{type:"application/zip"});
 }
const sections=[...fields.querySelectorAll('details')]
const tabs=[...document.querySelectorAll('#ednav button')]
const viewport=$('#edpreview'), work=$('#workspace')
let restoring=false,stack=[],cursor=-1
function tab(i,focus){
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i?'true':'false'))
 sections.forEach((d,j)=>{d.hidden=j!==i;d.open=j===i})
 fields.scrollTop=0;work.classList.remove('view');put($("#mobileView"),"Preview")
 if(focus){focus.focus();focus.scrollIntoView({block:'nearest'});if(typeof focus.select==='function')focus.select()}
}
tabs.forEach((b,i)=>b.onclick=()=>tab(i))
fields.addEventListener('invalid',e=>{const i=sections.indexOf(e.target.closest('details'));if(i>=0)tab(i)},true)
function snapshot(){
 if(restoring)return
 const prev=stack[cursor]
 if(prev&&JSON.stringify({...prev,photo:null})===JSON.stringify({...draft,photo:null})&&prev.photo===draft.photo)return
 stack.splice(cursor+1)
 stack.push(structuredClone(draft));if(stack.length>40)stack.shift()
 cursor=stack.length-1
 buttons()
}
function buttons(){
 $('#undo').disabled=cursor<1
 $('#redo').disabled=cursor>=stack.length-1
}
function jump(delta){
 if(photoBusy||!stack[cursor+delta])return
 cursor+=delta
 draft=structuredClone(stack[cursor])
 for(const key of keys)fields.elements.namedItem(key).value=draft[key]
 $('#editems').replaceChildren();draft.items.forEach(addRow)
 restoring=true;save();restoring=false;buttons()
}
$('#undo').onclick=()=>jump(-1);$('#redo').onclick=()=>jump(1)
function enhance(){
 preview.querySelectorAll('.story,.testimonial,.secondary').forEach(el=>{el.onclick=()=>tab(4,fields.elements.namedItem(el.matches('.story')?'story':el.matches('.testimonial')?'quote':'cta'))})
 preview.querySelectorAll('.cards article').forEach((el,i)=>el.onclick=()=>tab(2,$('#editems').children[i]?.querySelector('input')))

 preview.querySelectorAll('h1,.brand b,.brand span,.hero p,.hero img,.bottom p,.offer h2').forEach(el=>{
  const k=el.matches('h1')?'heading':el.matches('b')?'name':el.matches('span')?'location':el.matches('img')?'alt':el.matches('h2')?'action':el.closest('.bottom')?'hours':'intro'
  el.title=T('Edit '+k)
  el.onclick=()=>tab(k==='alt'?1:k==='action'?2:k==='hours'?3:0,fields.elements.namedItem(k))
 })
 preview.querySelectorAll('.offer details').forEach((el,i)=>{
  el.querySelector('summary').addEventListener('dblclick',()=>tab(2,$('#editems').children[i]?.querySelector('input')))
 })
 const luminance=c=>{const [r,g,b]=c.match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b}
 const [lo,hi]=[draft.paper,draft.ink].map(c=>luminance(c.slice(1))).sort((a,b)=>a-b)
 const ratio=(hi+.05)/(lo+.05)
 $('#contrast').textContent=ratio.toFixed(1)+' : 1 · '+T(ratio>=4.5?'Good text contrast':'Try stronger contrast')
 $('#contrast').classList.toggle('warn',ratio<4.5)
 $('#draftname').textContent=draft.name||T('Untitled website')
}
for(const [paper,ink] of [['#fff1d2','#662719'],['#182d29','#d6f39c'],['#d9e8ff','#192952'],['#f5ddee','#752153'],['#ece6fe','#351a5d'],['#fafaf5','#202020']]){
 const b=document.createElement('button');b.type='button';b.textContent='Aa';b.style.backgroundColor=paper;b.style.color=ink;b.title=paper+' / '+ink
 b.onclick=()=>{fields.elements.paper.value=paper;fields.elements.ink.value=ink;save()}
 $('#palettes').append(b)
}
$('#mobileView').onclick=()=>{work.classList.toggle('view');put($('#mobileView'),work.classList.contains('view')?'Edit':'Preview')}
$('#edwide').onclick=()=>size(false);$('#ednarrow').onclick=()=>size(true)
const cloud=new Map()
const queryProject=new URLSearchParams(location.search).get('project')
const errors={signin:'Sign in to your hosting account first.',offline:'Account services are unavailable.',conflict:'A newer version exists. Reopen it from Account before making changes.',card:'Verify your card in Account first.',size:'This project is too large. Try a smaller photo.',full:'Storage limit reached. Remove an unused draft or contact support.',gone:'This project is unavailable. Check your account.',slow:'Too many submissions. Try again later.',fields:'Check your business name and contact details.','name-bad':'Choose 3–32 letters or numbers with single hyphens.','name-taken':'That address is taken. Try another.',stopped:'This site is offline. Check its status in Account.'}
const message=e=>errors[e.message]||'Could not reach your account. Please try again.'
const note=$('#publishNote'),submit=$('#submitSite'),address=$('#siteName'),link=$('#manageAccount')
let busy=false
function linkProject(){
 const project=cloud.get(id)
 const lang=new URLSearchParams(location.search).get('lang')
 history.replaceState(null,'','/builder/?template='+id+(project?'&project='+project.id:'')+(lang?'&lang='+encodeURIComponent(lang):''))
}
function localSave(){
 try{localStorage.setItem('seek-project:'+id,JSON.stringify(draft));return true}catch{return false}
}
async function storeProject(){
 const project=cloud.get(id)
 const data=await seekProjects('/save',{template:id,draft,id:project?.id,rev:project?.rev})
 cloud.set(id,data);linkProject()
 return data
}
function lock(on){
 busy=on
 work.inert=on
 submit.disabled=on
 $('#done').disabled=on
}
$('#publish').oncancel=e=>{if(busy)e.preventDefault()}
$('#persist').onclick=async()=>{
 if(busy||photoBusy)return
 save()
 lock(true)
 put(status,'Saving…')
 try{
  await storeProject()
  put(status,'Saved to Account')
 }catch(e){
  const saved=!cloud.has(id)&&localSave()
  if(cloud.has(id))put(status,message(e))
  else put(status,'{device} {account}',{device:()=>T(saved?'Saved on this device.':'Device storage full.'),account:()=>T(e.message==='signin'?'Sign in to sync.':message(e))})
 }finally{lock(false)}
}
async function ready(){
 link.href='https://host.seek.lu/?view=card&lang='+seekLanguage.lang+'#account'
 submit.hidden=true
 link.hidden=true
 $('#publishFields').hidden=true
 put(note,'Checking your account…')
 try{
  const user=await seekProjects()
  const existing=user.projects.find(p=>p.id===cloud.get(id)?.id)
  if(!user.card){
   put(note,'Verify your card before publishing. Your trial is free and does not renew automatically.')
   link.hidden=false;put(link,'Verify card ↗');return
  }
  address.value=existing?.name||draft.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,32).replace(/^-|-$/g,'')
  address.readOnly=!!existing?.name
  $('#mine').checked=false
  $('#publishFields').hidden=submit.hidden=false
  put(submit,existing?.name?'Submit update':'Submit for review')
  put(note,existing?.name?'Your current version stays online during review.':'Your 48 free hours start after approval. No automatic charge.')
 }catch(e){
  put(note,e.message==='signin'?'Sign in to publish, then come back to this tab.':'Publishing is waiting for Seek Hosting setup. You can still save this draft on your device.')
  if(e.message==='signin'){link.hidden=false;put(link,'Sign in ↗')}
 }
}
$('#edpublish').onclick=()=>{
 if(busy||photoBusy)return
 $('#publish').showModal();ready()
}
$('#done').onclick=()=>$('#publish').close()
window.addEventListener('focus',()=>{if($('#publish').open&&!busy&&!link.hidden&&link.hostname==='host.seek.lu')ready()})
$('#publishForm').onsubmit=async e=>{
 e.preventDefault()
 if(busy||submit.hidden)return
 const zip=file();if(!zip)return
 lock(true)
 put(note,'Saving your project…')
 try{
  const project=await storeProject()
  put(note,'Sending your site for review…')
  const result=await seekProjects('/'+project.id+'/publish?mine=1&rev='+project.rev+'&name='+encodeURIComponent(address.value),zip)
  put(note,'{site} is in review. Once approved, open Account to buy hosting.',{site:result.name+'.seek.lu'})
  link.href='/account/';put(link,'View websites →');link.hidden=false
  put(status,'Saved to Account · In review')
  $('#publishFields').hidden=submit.hidden=true
 }catch(err){put(note,message(err))}
 finally{lock(false)}
}
const refreshPrice=seekDuration($('#hostMonths'),()=>9,()=>seekLanguage.lang)
// The preview's hints, the contrast note and the price are painted, so paint them again in the new language
seekLanguage.later.push(()=>{paint();refreshPrice()})
async function openSaved(){
 if(!queryProject)return
 lock(true)
 try{
  if(!/^[a-f0-9]{32}$/.test(queryProject))throw Error('gone')
  const data=await seekProjects('/'+queryProject)
  if(!Object.hasOwn(templates,data.template))throw Error('gone')
  drafts.set(data.template,data.draft)
  cloud.set(data.template,{id:data.id,rev:data.rev})
  loadTemplate(data.template)
  put(status,'Opened from Account')
 }catch(e){put(status,message(e))}
 finally{lock(false)}
}

$('#eddownload').onclick=()=>{
 const zip=file();if(!zip)return
 const a=document.createElement('a');a.href=URL.createObjectURL(zip);a.download=zip.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 put(status,'ZIP ready. Keep a copy of your website.')
}
loadTemplate(Object.hasOwn(templates,selected)?selected:'restaurants')
tab(0)
openSaved()
})()

