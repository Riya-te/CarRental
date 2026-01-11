import nodemailer from "nodemailer";

export const sendBookingConfirmationMail = async ({
  to,
  name,
  car,
  pickupDate,
  returnDate,
  price,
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
      <h2>🚗 Booking Confirmed!</h2>

      <p>Hi <strong>${name}</strong>,</p>

      <p>Your booking has been successfully confirmed. Here are the details:</p>

      <table style="margin-top: 15px">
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
        <tr>
          <td><strong>Total Price:</strong></td>
          <td>₹${price}</td>
        </tr>
      </table>

      <p style="margin-top: 20px">
        We hope you enjoy your ride 🚘  
        If you need any help, feel free to contact us.
      </p>

      <p>
        <strong>Car Rental Team</strong>
      </p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Car Rental" <${process.env.EMAIL_USER}>`,
    to,
    subject: "🚗 Your Car Booking is Confirmed!",
    html,
  });
};
