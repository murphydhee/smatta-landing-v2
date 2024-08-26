const API_URL = 'https://colonees-backend-api-7542d50ab5a4.herokuapp.com';

export async function joinBusinessWaitlist(formObject) {
  try {
    const res = await fetch(`${API_URL}/api/business-waitlist`, {
      method: 'POST',
      body: JSON.stringify({
        email: formObject.email,
        full_name: formObject.fullName,
        business_name: formObject.businessName,
        business_industry: formObject.businessIndustry,
        subscribed: formObject.isSubscribed,
      }),
      headers: {
        'Content-type': 'application/json',
      },
    });

    if (!res.ok) {
      const { message } = await res.json();
      throw new Error(message || 'Failed to join business waitlist');
    }
    const { message } = await res.json();
    console.log('successful', message);
    return message;
  } catch (error) {
    throw new Error('Failed to join business waitlist: ' + error.detail);
  }
}

export async function joinTalentWaitlist(formObject) {
  try {
    const res = await fetch(`${API_URL}/api/talent-waitlist`, {
      method: 'POST',
      body: JSON.stringify({
        email: formObject.email,
        full_name: formObject.fullName,
        industry: formObject.industry,
        designation: formObject.designation,
        subscribed: formObject.subscribed,
      }),
      headers: {
        'Content-type': 'application/json',
      },
    });

    if (!res.ok) {
      const { message } = await res.json();
      throw new Error(message || 'Failed to join talent waitlist');
    }
    const { message } = await res.json();
    console.log('successful', message);
    return message;
  } catch (error) {
    throw new Error('Failed to join talent waitlist: ' + error.detail);
  }
}
