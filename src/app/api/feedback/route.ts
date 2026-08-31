import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Basic validation
    if (!body.message || typeof body.rating !== 'number') {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Get the Web3Forms Access Key from environment variables
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    
    if (!accessKey) {
      console.warn('[API] WEB3FORMS_ACCESS_KEY is missing. Mocking success.');
      // Simulate a slight delay for realistic UX in dev if no key is provided
      await new Promise((resolve) => setTimeout(resolve, 800));
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // Send the data to Web3Forms to trigger the email
    const web3formsResponse = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New ${body.rating}-Star Private Feedback - Vyani Mart`,
        from_name: 'QR Review App',
        Name: body.name || 'Anonymous',
        Contact: body.contact || 'Not provided',
        Rating: `${body.rating} out of 5 stars`,
        Message: body.message,
        ConsentToContact: body.consent ? 'Yes' : 'No'
      })
    });

    const result = await web3formsResponse.json();

    if (result.success) {
      return NextResponse.json({ success: true }, { status: 200 });
    } else {
      console.error('[API] Web3Forms Error:', result);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }
    
  } catch (error) {
    console.error('[API] Error processing feedback:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
