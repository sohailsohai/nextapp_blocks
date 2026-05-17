import { saveContact, getContacts, updateContact, deleteContact } from "../../../lib/db";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9 ()+\-]{7,20}$/;

export async function GET() {
  try {
    const contacts = await getContacts();
    return new Response(
      JSON.stringify({ success: true, contacts }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Contact API GET error:", error);
    return new Response(
      JSON.stringify({ error: "Unable to fetch contacts." }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}

export async function POST(request) {
  try {
    const { name, email, phone, propertyType, message } = await request.json();

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return new Response(
        JSON.stringify({ error: "Name, email, and message are required." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Please provide a valid email address." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    if (!phone?.trim() || !phoneRegex.test(phone)) {
      return new Response(
        JSON.stringify({ error: "Please provide a valid phone number." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const contact = await saveContact({ name, email, phone, propertyType, message });

    return new Response(
      JSON.stringify({ success: true, contact }),
      { status: 201, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Contact API POST error:", error);
    return new Response(
      JSON.stringify({ error: "Unable to save contact details. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}

export async function PUT(request) {
  try {
    const { id, name, email, phone, propertyType, message } = await request.json();

    if (!id || !name?.trim() || !email?.trim() || !message?.trim()) {
      return new Response(
        JSON.stringify({ error: "ID, name, email, and message are required." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Please provide a valid email address." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    if (!phone?.trim() || !phoneRegex.test(phone)) {
      return new Response(
        JSON.stringify({ error: "Please provide a valid phone number." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    await updateContact({ id, name, email, phone, propertyType, message });

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Contact API PUT error:", error);
    return new Response(
      JSON.stringify({ error: "Unable to update contact details." }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}

export async function DELETE(request) {
  try {
    const { id } = await request.json();

    if (!id) {
      return new Response(
        JSON.stringify({ error: "ID is required." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    await deleteContact(id);

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Contact API DELETE error:", error);
    return new Response(
      JSON.stringify({ error: "Unable to delete contact." }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
