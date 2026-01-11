import nodemailer from "nodemailer";

export const sendBookingCancellationMail = async ({
  to,
  name,
  car,
  pickupDate,
  returnDate,
}) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px">
      <h2 style="color:#dc2626">❌ Booking Cancelled</h2>

      <p>Hi <strong>${name}</strong>,</p>

      <p>
        We regret to inform you that your booking has been <strong>cancelled</strong>.
        Below are the booking details:
      </p>

      <table style="margin-top:15px">
        <tr>
          <td><strong>Car:</strong></td>
          <td>${car.brand} ${car.model}</td>
        </tr>
        <tr>
          <td><strong>Pickup Date:</strong></td>
          <td>${new Date(pickupDate).toDateString()}</td>
        </tr>
        <tr>
          <td><strong>Return Date:</strong></td>
          <td>${new Date(returnDate).toDateString()}</td>
        </tr>
      </table>

      <p style="margin-top:20px">
        We apologize for the inconvenience caused 🙏  
        Please feel free to browse and book another vehicle anytime.
      </p>

      <p>
        If you have any questions, contact us anytime.
      </p>

      <p>
        <strong>Car Rental Team</strong>
      </p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Car Rental" <${process.env.EMAIL_USER}>`,
    to,
    subject: "❌ Your Car Booking Has Been Cancelled",
    html,
  });
};
