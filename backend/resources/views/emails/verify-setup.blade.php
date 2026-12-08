<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Email Verification</title>
</head>

<body style="margin:0; padding:0; background:#f1f5f9; font-family:Arial, sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 15px;">
    <tr>
        <td align="center">

            <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                style="max-width:560px; background:#ffffff; border-radius:16px; overflow:hidden;"
            >

                <tr>
                    <td style="background:#0f172a; padding:30px; text-align:center;">
                        <h1 style="margin:0; color:#ffffff; font-size:24px;">
                            ZION BUILDING
                        </h1>

                        <p style="margin:8px 0 0; color:#cbd5e1;">
                            Administration Portal
                        </p>
                    </td>
                </tr>

                <tr>
                    <td style="padding:40px 35px;">

                        <h2 style="margin-top:0; color:#0f172a;">
                            Verify your email address
                        </h2>

                        <p style="color:#475569; line-height:1.6;">
                            Use the verification code below to continue
                            setting up your administrator account.
                        </p>

                        <div
                            style="
                                margin:30px 0;
                                padding:20px;
                                background:#eff6ff;
                                border-radius:12px;
                                text-align:center;
                            "
                        >
                            <div
                                style="
                                    font-size:34px;
                                    font-weight:bold;
                                    letter-spacing:10px;
                                    color:#1d4ed8;
                                "
                            >
                                {{ $otp }}
                            </div>
                        </div>

                        <p style="color:#64748b; font-size:14px; line-height:1.6;">
                            This code expires in <strong>10 minutes</strong>.
                            If you did not request this verification,
                            you can safely ignore this email.
                        </p>

                    </td>
                </tr>

                <tr>
                    <td
                        style="
                            padding:20px 35px;
                            background:#f8fafc;
                            color:#94a3b8;
                            font-size:12px;
                            text-align:center;
                        "
                    >
                        © {{ date('Y') }} Zion Building & Plumbing Technology
                    </td>
                </tr>

            </table>

        </td>
    </tr>
</table>

</body>
</html>