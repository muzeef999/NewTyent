import connect from "@/app/lib/mongoDB"
import Lead from "@/models/Leads";


export const POST = async (request) => {
  try {
    const body = await request.json();

    const { name, number, location } = body;

    // Validate required fields
    if (
      typeof name !== "string" ||
      typeof number !== "string" ||
      typeof location !== "string" ||
      !name.trim() ||
      !number.trim() ||
      !location.trim()
    ) {
      return Response.json(
        {
          success: false,
          error: "Name, mobile number and city are required.",
        },
        { status: 400 }
      );
    }

    // Validate Indian mobile number
    const numberRegex = /^[6-9]\d{9}$/;

    if (!numberRegex.test(number.trim())) {
      return Response.json(
        {
          success: false,
          error: "Enter a valid 10-digit mobile number.",
        },
        { status: 400 }
      );
    }

    // Connect to MongoDB
    await connect();

    // Create new lead
    const newLead = new Lead({
      name: name.trim(),
      number: number.trim(),
      location: location.trim(),
    });

    // Save lead
    await newLead.save();

    // Success response
    return Response.json(
      {
        success: true,
        message: "Lead created successfully!",
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Lead creation failed:", error);

    // Invalid JSON
    if (error instanceof SyntaxError) {
      return Response.json(
        {
          success: false,
          error: "Invalid request data.",
        },
        { status: 400 }
      );
    }

    // Mongoose validation error
    if (error.name === "ValidationError") {
      return Response.json(
        {
          success: false,
          error: "Lead validation failed.",
        },
        { status: 400 }
      );
    }

    // MongoDB duplicate key error
    if (error.code === 11000) {
      return Response.json(
        {
          success: false,
          error: "Duplicate lead information.",
        },
        { status: 409 }
      );
    }

    // Internal server error
    return Response.json(
      {
        success: false,
        error: "Unable to create lead. Please try again.",
      },
      { status: 500 }
    );
  }
};


  export const GET = async (request) => {
    try {
      await connect();
  
      const leads = await Lead.find();
  
      return new Response(JSON.stringify(leads), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  };
  

  export const PUT = async (request) => {
    try {
      // Connect to the database
      await connect();
  
      // Parse the request body
      const body = await request.json();
  
      const { leadId, assignedTo, status } = body;
  
      // Validate required fields
      if (!leadId || !assignedTo || !status) {
        return new Response(
          JSON.stringify({ error: "Lead ID, assignedTo, and status are required." }),
          { status: 400 }
        );
      }
  
      // Find the lead by its ID and update assignedTo and status
      const updatedLead = await Lead.findByIdAndUpdate(
        leadId,
        { assignedTo, status },
        { new: true } // Return the updated document
      );
  
      // If the lead wasn't found
      if (!updatedLead) {
        return new Response(
          JSON.stringify({ error: "Lead not found." }),
          { status: 404 }
        );
      }
  
      return new Response(
        JSON.stringify({ message: "Lead updated successfully!", updatedLead }),
        { status: 200 }
      );
    } catch (error) {
      return new Response(
        JSON.stringify({ error: "Something went wrong: " + error.message }),
        { status: 500 }
      );
    }
  };
  
