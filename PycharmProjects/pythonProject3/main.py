

import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import time

def send_email(sender_email, sender_password, recipient_emails, subject, message, num_emails, delay_between_emails=5):
    try:
        server = smtplib.SMTP("smtp.gmail.com", 587)
        server.starttls()
        server.login(sender_email, sender_password)

        for i in range(num_emails):
            recipient_email = recipient_emails[i % len(recipient_emails)]  # Cycle through recipient emails
            msg = MIMEMultipart()
            msg['From'] = sender_email
            msg['To'] = recipient_email
            msg['Subject'] = subject

            msg.attach(MIMEText(message, 'plain'))

            server.sendmail(sender_email, recipient_email, msg.as_string())
            time.sleep(delay_between_emails)  # Add a delay before sending the next email

        server.quit()
        print(f'Successfully sent {num_emails} emails to recipients.')
    except Exception as e:
        print(f"Failed to send emails. Error: {str(e)}")

if __name__ == "__main__":
    sender_email = "axkindler@gmail.com"  # Replace with your Gmail email address
    sender_password = "cpnv kkes gvsa oxhs"  # Replace with your Gmail password or an App Password
    recipient_emails = ["mera.murphy@menloschool.org"]  # Replace with recipient email addresses
    subject = "Test Email"
    message = "This is a test email sent from a custom Python email sender."
    num_emails = 250  # Change this to the desired number of emails to send
    delay_between_emails = 1  # Change this to the desired delay in seconds

    send_email(sender_email, sender_password, recipient_emails, subject, message, num_emails, delay_between_emails)
