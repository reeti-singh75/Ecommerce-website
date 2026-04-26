import nodemailer from 'nodemailer';

const sendEmail = async ({ to, subject, html }) => {
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: process.env.SMTP_PORT || 587,
            secure: false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });

        await transporter.sendMail({
            from: `"Ecommerce Store" <${process.env.SMTP_USER}>`,
            to,
            subject,
            html
        });

        return true;
    } catch (error) {
        console.error('Email error:', error.message);
        return false;
    }
};

export const sendOrderConfirmationEmail = async (userEmail, order) => {
    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #333;">Order Confirmation</h2>
      <p>Thank you for your order!</p>
      <div style="background: #f5f5f5; padding: 15px; border-radius: 5px;">
        <p><strong>Order ID:</strong> ${order._id}</p>
        <p><strong>Total:</strong> $${order.totalPrice.toFixed(2)}</p>
        <p><strong>Status:</strong> ${order.status}</p>
      </div>
      <h3>Items:</h3>
      <ul>
        ${order.items.map(item => `<li>${item.name} x ${item.quantity} - $${item.price.toFixed(2)}</li>`).join('')}
      </ul>
      <p style="color: #666; font-size: 12px;">You will receive another email when your order ships.</p>
    </div>
  `;

    return await sendEmail({
        to: userEmail,
        subject: `Order Confirmation - ${order._id}`,
        html
    });
};

export default sendEmail;

