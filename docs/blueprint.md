# **App Name**: CivicTrack

## Core Features:

- Request Submission Form: A form allowing residents to input new service requests with fields for request type, location address, submission date, and reference number.
- Persistent Request Log: Display service requests in a structured format (table or list) showing the submission date, request type, location, reference, and status, loaded from localStorage on app startup and updated with each change.
- Status Management: Enable editing the status of each request via a dropdown menu with options like 'Submitted', 'In Progress', and 'Completed', saved locally.
- Local Data Persistence: Save new requests to localStorage as a JSON array upon submission with an initial 'Submitted' status.
- Deletion: Each entry in the request log has a "Delete" button which removes it from the UI and from localStorage

## Style Guidelines:

- Primary color: Soft blue (#79B4B7) to convey trustworthiness and civic duty without being overly bureaucratic.
- Background color: Light gray (#F0F0F0) for a clean, neutral backdrop that keeps the focus on the content.
- Accent color: Muted green (#8FBC8F) to highlight interactive elements like buttons and status indicators, offering a subtle, positive cue for updates.
- Body and headline font: 'PT Sans', a humanist sans-serif, for both headlines and body text, to balance modernity with a touch of warmth and readability.
- Use a simple, single-column layout for the submission form and the request log to ensure ease of use and accessibility on all devices.
- Add subtle transition animations when the user adds a request or changes status.