import { useCallback } from 'react';

interface WebinarDetails {
  title: string;
  description: string;
  date: string;
  time: string;
  duration: number;
  url: string;
  organizer: string;
  organizerEmail: string;
}

export function useCalendarInvite() {
  const generateICSFile = useCallback((webinar: WebinarDetails): string => {
    const startDate = new Date(`${webinar.date}T${webinar.time}`);
    const endDate = new Date(startDate.getTime() + webinar.duration * 60000);

    const formatDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Omugwo Academy//Webinar//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `DTSTART:${formatDate(startDate)}`,
      `DTEND:${formatDate(endDate)}`,
      `DTSTAMP:${formatDate(new Date())}`,
      `UID:webinar-${Date.now()}@omugwoacademy.com`,
      `SUMMARY:${escapeICSText(webinar.title)}`,
      `DESCRIPTION:${escapeICSText(webinar.description)}`,
      `URL:${webinar.url}`,
      `ORGANIZER;CN=${escapeICSText(webinar.organizer)}:mailto:${webinar.organizerEmail}`,
      'STATUS:CONFIRMED',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'DESCRIPTION:Webinar starting in 15 minutes',
      'TRIGGER:-PT15M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    return icsContent;
  }, []);

  const downloadICS = useCallback((webinar: WebinarDetails) => {
    const icsContent = generateICSFile(webinar);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `webinar-${webinar.title.toLowerCase().replace(/\s+/g, '-')}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  }, [generateICSFile]);

  const generateGoogleCalendarLink = useCallback((webinar: WebinarDetails): string => {
    const startDate = new Date(`${webinar.date}T${webinar.time}`);
    const endDate = new Date(startDate.getTime() + webinar.duration * 60000);

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: webinar.title,
      details: webinar.description,
      dates: `${formatGoogleDate(startDate)}/${formatGoogleDate(endDate)}`,
      location: webinar.url,
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }, []);

  const generateOutlookLink = useCallback((webinar: WebinarDetails): string => {
    const startDate = new Date(`${webinar.date}T${webinar.time}`);
    const endDate = new Date(startDate.getTime() + webinar.duration * 60000);

    const params = new URLSearchParams({
      subject: webinar.title,
      body: webinar.description,
      startdt: startDate.toISOString(),
      enddt: endDate.toISOString(),
      location: webinar.url,
    });

    return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
  }, []);

  return {
    generateICSFile,
    downloadICS,
    generateGoogleCalendarLink,
    generateOutlookLink,
  };
}

function escapeICSText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '');
}

function formatGoogleDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0];
}
